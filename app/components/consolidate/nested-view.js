import Component from '@ember/component';
import { computed, set } from '@ember/object';

export default Component.extend({
  tagName: "",
  seletedInEditing: computed("editing.length", function() {
    var metric = this.get("metric");
    return this.get("editing").filter(function(m) {
      return m.type == metric.type && m.id == metric.id;
    }).length > 0;
  }),
  customMetric: computed("metric", function() {
    var metric = this.get("metric");
    return this.get("customMetrics").filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),
  actions: {
    moveDown: function(metric, currentIndex) {
      var parent = this.get("customMetric");
      var id = metric.type +":"+metric.id;
      var formulas = parent.formula.map(function(m) {
        return m.type +":"+ m.id;
      });
      var next = formulas[currentIndex + 1];
      if(next) {
        formulas[currentIndex] = next;
        formulas[currentIndex + 1] = id;
      }
      this.formulaSort(formulas, parent);
    },
    moveUp: function(metric, currentIndex) {
      var parent = this.get("customMetric");
      var id = metric.type +":"+metric.id;
      var formulas = parent.formula.map(function(m) {
        return m.type +":"+ m.id;
      });
      var prev = formulas[currentIndex - 1];
      if(prev) {
        formulas[currentIndex] = prev;
        formulas[currentIndex - 1] = id;
      }
      this.formulaSort(formulas, parent);
    },
    sendMoveDown: function(metric, index) {
      this.sendMoveDown(metric, index);
    },
    sendMoveUp: function(metric, index) {
      this.sendMoveUp(metric, index);
    },
    saveMetric: function(metric) {
      this.saveMetric(metric);
    },
    toggleMetricEditing: function(metric, parentID) {
      set(metric, "parentID", parentID);
      this.toggleMetricEditing(metric, parentID);
    },
    updateName: function(metric) {
      this.updateName(metric);
    },
  },
  formulaSort: function(formulas, parent) {
    var formula = formulas.map(function(id) {
      var f = parent.formula.filter(function(m) {
        return m.type +":"+ m.id == id;
      })[0];
      return f;
    });
    set(parent, "formula", formula);
    this.saveMetric(parent);
  },
});
