import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { later } from "@ember/runloop";

export default Component.extend({
  ajax: service(),

  random: service(),

  router: service(),

  toast: service(),

  user: service(),

  windowView: service(),

  schedule: null,

  tagName: "",

  metricsLoading: computed("customMetrics", "sortedCustomMetrics", function() {
    if (!Array.isArray(this.get("customMetrics"))) {
      return true;
    }

    return false;
  }),

  sortedCustomMetrics: computed(
    "reloadSort",
    "customMetrics.length",
    function() {
      var cms = this.get("customMetrics") || [];
      return cms
        .filter(function(cm) {
          return cm.top_level;
        })
        .sortBy("order");
    }
  ),

  unmapped: computed(
    "customMetrics.length",
    "allMetrics",
    "reloadUnmapped",
    function() {
      if (this.get("customMetrics")) {
        var inFormula = this.get("customMetrics").flatMap(function(cm) {
          return cm.formula
            .filter(function(m) {
              return m.type == "metric";
            })
            .map(function(m) {
              return m.type + ":" + m.id;
            });
        });
        var unmapped = (this.get("allMetrics") || []).filter(function(m) {
          return !inFormula.includes("metric:" + m.id);
        });
        return unmapped;
      } else {
        return [];
      }
    }
  ),

  unmappedMetricsList: computed("unmapped", function() {
    let metrics = this.get("allMetrics").filter(metric => {
      let unmapped = this.get("unmapped");
      if (unmapped.includes(metric)) {
        return true;
      }
    });

    let formattedMetrics = metrics.map(metric => {
      return { value: metric, label: metric.name };
    });

    return formattedMetrics;
  }),

  didInsertElement: function() {
    this.get("ajax")
      .request("/i2/schedules?client_id=" + this.get("client.id"))
      .then(
        response => {
          var schedule = response.schedules.filter(function(s) {
            return (
              s.active &&
              ["xero", "quickbooks", "quickbooks_enterprise"].includes(
                s.integration
              )
            );
          })[0];
          if (schedule) {
            var params =
              "client_id=" +
              this.get("client.id") +
              "&report=" +
              this.get("filter");
            this.set("steps", [
              {
                name: this.get("filter"),
                url: "/i2/" + schedule.integration + "/metrics?" + params
              }
            ]);
            this.set("schedule", schedule);
            this.get("ajax")
              .request("/i2/" + schedule.integration + "/all?" + params)
              .then(
                resp => {
                  this.set("allMetrics", resp.metrics.sortBy("name"));
                },
                () => {}
              );
          }
        },
        () => {}
      );
  },

  editNextMetric() {
    let customMetric = this.get("editingCustomMetric");
    let currentIndex = this.get("sortedCustomMetrics").indexOf(customMetric);
    let nextMetric = this.get("sortedCustomMetrics").objectAt(currentIndex + 1);

    if (nextMetric) {
      this.setEditingCM(nextMetric);
    }
  },

  actions: {
    addMetric: function(metric) {
      let addedMetric = Array.isArray(metric) ? metric[0] : metric;

      if (this.get("editingCustomMetric")) {
        this.updateCustomMetric(
          this.get("editingCustomMetric"),
          this.get("client"),
          addedMetric
        );
        this.editNextMetric();
      } else {
        this.get("toast").toast({message: "Adding " + addedMetric.name + " to the consolidation."})
        this.addAsCustomMetric(addedMetric, this.get("index"));
      }
    },

    editMetricFor: function(customMetric) {
      this.forClient(this.get("client"));
      this.setEditingCM(customMetric);
      if (!this.steps || this.steps.length <= 0) {
        this.get("toast").toast({
          message: "Clients need an active schedule to consolidate data"
        });
      }
    },

    hideUnmappedMetrics() {
      this.send("stopEditing");
    },

    switchAndGoto: function(client, path) {
      var clientView = this;
      clientView
        .get("toast")
        .toast({ message: "Switching to " + client.name });
      later(() => {
        clientView.user.setAccountFilter("client_id=" + client.id);
        clientView.router.transitionTo(path);
      }, 600);
    },

    stopEditing: function() {
      this.forClient(null);
      this.set("showUnmapped", false);
      this.setEditingCM(null);
    },

    stopUnmapped: function() {
      this.set("showUnmapped", false);
    },

    transitionToClientSchedule(client, integration) {
      this.get("toast").toast({
        message: "Switching to " + client.name
      });
      later(() => {
        this.get("user").setAccountFilter("client_id=" + client.id);
        this.get("router").transitionTo("schedules/show", integration);
      }, 600);
    },

    toggleUnmappedMetrics: function() {
      this.forClient(this.get("client"));
      this.set("showUnmapped", !this.get("showUnmapped"));
      if (!this.steps || this.steps.length <= 0) {
        this.get("toast").toast({
          message: "Clients need an active schedule to consolidate data"
        });
      }
    },

    // Clear formula metric with a 0
    clearMetric: function(customMetric, index) {
      customMetric.formula.replace(index, 1, [{ name: "0", type: "number" }]);
      this.saveMetric(customMetric);
    }
  }
});
