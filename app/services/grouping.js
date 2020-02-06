import Service from "@ember/service";
import { set } from "@ember/object";
import { inject as service } from "@ember/service";
import DS from 'ember-data';

export default Service.extend({
  ajax: service(),

  random: service(),

  store: service(),

  toast: service(),

  // Move Editing metrics into metric
  // metric - can be null for top level
  // editing - the metrics you want to add into the metric abovev
  // customMetrics - current Custom Metrics
  // filter - filter to apply to Custom Metrics
  moveTo: function(metric, editing, customMetrics, filter) {
    var toSave = [];
    for (var i = 0; i < editing.length; i++) {
      // Which metrics you are adding
      var toAdd = editing[i];
      set(toAdd, "top_level", false);
      set(toAdd, "topLevel", false);
      // Remove from Parent
      if (toAdd.parentID) {
        var parent = customMetrics.filter(function(m) {
          return m.id == toAdd.parentID;
        })[0];
        if (parent) {
          // Remove metric from formula
          var without = parent.formula.filter(function(f) {
            return f.id == toAdd.id && f.type == toAdd.type;
          })[0];
          if (without) {
            parent.formula.removeObject(without);
          }

          // Mark parent to be saved
          var needToSave = toSave.filter(function(f) {
            return f.id == parent.id && f.type == parent.type;
          });
          if (needToSave.length == 0) {
            toSave.push(parent);
          }
          // set(parent, "formula", without);
        }
      }
      if (metric) {
        // Do not duplicate
        var exiting = metric.formula.filter(function(m) {
          return m.id == toAdd.id && m.type == "custom";
        });
        // Add to formula
        if (exiting.length == 0) {
          // Have to do this because ember data does not include the
          // ID when the object is "serialized"
          if (toAdd instanceof DS.Model) {
            toAdd = {id: parseInt(toAdd.id), ...toAdd.toJSON()}
          }
          metric.formula.pushObject(toAdd);
        }
      } else {
        set(toAdd, "top_level", true);
        set(toAdd, "topLevel", true);
      }
    }

    for (var j = 0; j < toSave.length; j++) {
      this.save(toSave[j], filter); // save updated parent
    }
    if (metric) {
      this.save(metric, filter);
    }
  },

  moveUp: function(metric, customMetrics, filter) {
    var currentOrder = metric.order;
    if (metric.order > 1) {
      var before = customMetrics[currentOrder - 2];
      if (before) {
        set(metric, "order", currentOrder - 1);
        this.save(metric, filter);
        set(before, "order", currentOrder);
        this.save(before, filter);
      }
    }
  },

  moveDown: function(metric, customMetrics, filter) {
    var currentOrder = metric.order;
    var next = customMetrics[currentOrder];
    if (next) {
      set(metric, "order", currentOrder + 1);
      this.save(metric, filter);
      set(next, "order", currentOrder);
      this.save(next, filter);
    }
  },

  deleteWithin: function(customMetric, metric, filter) {
    var formula = customMetric.formula.reject(function(m) {
      return m.id == metric.id && m.type == metric.type;
    });

    let didCancel;
    if (metric.type == "custom") {
      didCancel = this.delete(metric, filter);
    }
    if (!didCancel) {
      set(customMetric, "formula", formula);
      this.save(customMetric, filter);
    }
  },

  moveDownWithinFormula: function(metric, customMetric, currentIndex, filter) {
    var id = metric.type + ":" + metric.id;
    var formulas = customMetric.formula.map(function(m) {
      return m.type + ":" + m.id;
    });
    var next = formulas[currentIndex + 1];
    if (next) {
      formulas[currentIndex] = next;
      formulas[currentIndex + 1] = id;
    }
    this.formulaSort(formulas, customMetric, filter);
  },

  moveUpWithinFormula: function(metric, customMetric, currentIndex, filter) {
    var id = metric.type + ":" + metric.id;
    var formulas = customMetric.formula.map(function(m) {
      return m.type + ":" + m.id;
    });
    var prev = formulas[currentIndex - 1];
    if (prev) {
      formulas[currentIndex] = prev;
      formulas[currentIndex - 1] = id;
    }
    this.formulaSort(formulas, customMetric, filter);
  },

  formulaSort: function(formulas, parent, filter) {
    var formula = formulas.map(function(id) {
      var f = parent.formula.filter(function(m) {
        return m.type + ":" + m.id == id;
      })[0];
      return f;
    });
    set(parent, "formula", formula);
    this.save(parent, filter);
  },

  delete: function(metric, filter) {
    if (!confirm("Are you sure? This action can not be undone.")) {
      return true;
    } else {
      this.get("ajax")
        .delete("/i2/custom_metrics/" + metric.id + "?" + filter, metric)
        .then(
          () => {},
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    }
  },

  // Save a Custom Metric
  // customMetrics - Custom Metrics to save
  // filter - filter to apply to Custom Metrics
  save: function(customMetric, filter) {
    this.get("ajax")
      .put("/i2/custom_metrics/" + customMetric.id + "?" + filter, customMetric)
      .then(
        response => {
          if (!customMetric.isDestroyed) {
            set(customMetric, "formula", response.custom_metric.formula);
            set(
              customMetric,
              "formulaString",
              response.custom_metric.formulaString
            );
          }
          this.set("reloadUnmapped", this.get("random").hex(10));
        },
        () => {}
      );
  }
});
