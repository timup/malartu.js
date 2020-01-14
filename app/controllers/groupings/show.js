import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed, set } from "@ember/object";

export default Controller.extend({
  queryParams: ['isNew'],

  ajax: service(),

  grouping: service(),

  toast: service(),

  windowView: service(),

  editing: [],

  isNew: null,

  showEditDetailsModal: false,

  showNewDetailsModal: false,

  groupingName: computed("model.grouping.value.name", function() {
    return this.get("model.grouping.value.name");
  }),

  metricsInGroup: computed("editing.{@each,@each.formula.@each}", function() {
    if (this.editing[0]) {
      return (this.editing[0].formula || []).map(function(f) {
        return f.type + ":" + f.id;
      });
    } else {
      return null;
    }
  }),

  newDetailsModalOpen: computed("isNew", "showNewDetailsModal", function() {
    return this.get("isNew") && this.get("showNewDetailsModal");
  }),

  topCustomMetrics: computed("model.grouping.value.customMetrics", function() {
    var cms = this.get("model.grouping.value.customMetrics") || [];
    return cms
      .filter(function(cm) {
        return cm.topLevel;
      })
      .sortBy("order");
  }),

  actions: {
    addGroup() {
      let last = this.get("topCustomMetrics").sortBy("order")[
        this.get("topCustomMetrics").length - 1
      ] || { order: 0 };

      let groupCustomMetric = {
        name: "",
        function: "sum",
        formula: [],
        grouping: this.get("groupingName"),
        order: last.order + 1
      };

      this.get("ajax")
        .post("/i2/custom_metrics", groupCustomMetric)
        .then(
          response => {
            let customMetric = response.custom_metric;
            customMetric.top_level = true;
            // There has to a better way to do this,
            // I just couldn't figure it out. TODO - clean up
            let payload = {customMetric: customMetric};
            this.store.pushPayload("custom-metric", payload);
            let storeCM = this.store.peekRecord('custom-metric', customMetric.id)
            this.model.grouping.value.customMetrics.pushObject(storeCM);
          },
          error => {
            this.get("toast").toast({ response: error });
          }
        );
    },

    addMetricToGroup() {
      console.log("add metric to group");
    },

    cancelDetailsModal() {
      if (this.get("isNew")) {
        this.transitionToRoute("groupings");
      } else {
        let changes = this.get("model.grouping.value").changedAttributes().name;
        if (changes) {
          this.set("model.grouping.value.name", changes[0]);
        }
        this.set("showEditDetailsModal", false);
      }
    },

    delete: function(metric) {
      this.get("grouping").delete(
        metric,
        "grouping=" + this.get("groupingName")
      );
      this.get("model.grouping.value.customMetrics").removeObject(metric);
    },

    deleteGrouping: function() {
      if (!confirm("Are you sure? This action can not be undone.")) {
        return true;
      } else {
        this.ajax
          .delete("/i2/custom_metrics/all?grouping=" + this.get("groupingName"))
          .then(
            () => {
              this.get("model.grouping.value").unloadRecord();
              this.transitionToRoute("groupings");
              this.get("toast").toast({
                message: `Deleted grouping ${this.get("groupingName")}`
              });
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    },

    saveDetails() {
      if (this.get("isNew") ) {
        this.send("addGroup");
        this.set("isNew", null);
      } else {
        this.set("showEditDetailsModal", false);
        let changes = this.get("model.grouping.value").changedAttributes().name;
        if (changes) {
          this.updateGroupingName(changes[0]);
        }
      }
    }
  },

  updateGroupingName(name) {
    this.ajax
      .put("/i2/custom_metrics/all?grouping=" + name, {
        name: this.get("groupingName")
      })
      .then(
        response => {},
        error => {
          this.get("toast").toast({ response: error });
        }
      );
  }
});
