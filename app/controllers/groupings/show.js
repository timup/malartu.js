import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed, set } from "@ember/object";

export default Controller.extend({
  queryParams: ["isNew"],

  ajax: service(),

  grouping: service(),

  random: service(),

  spacer: service(),

  toast: service(),

  windowView: service(),

  customMetrics: null,

  editing: [],

  isNew: null,

  showEditDetailsModal: false,

  showNewDetailsModal: false,

  steps: [
    {
      name: "Data",
      url:
        "/i2/dashboard/elements/data?filter=By Datasource,User Defined Metric"
    }
  ],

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

  topCustomMetrics: computed(
    "reloadSort",
    "customMetrics.{[],@each}",
    "customMetrics.@each.{topLevel,order}",
    function() {
      var customMetrics = this.get("customMetrics") || [];

      return customMetrics
        .filter(function(customMetric) {
          return customMetric.topLevel;
        })
        .sortBy("order");
    }
  ),

  order: computed(
    "uniqueOrdering",
    "customMetrics.{[],@each}",
    "customMetrics.@each.{topLevel,order}",
    function() {
      let topLevelOrders = this.get("customMetrics")
        ? this.get("customMetrics")
            .filter(metric => {
              return metric.topLevel;
            })
            .map(metric => {
              return metric.order;
            })
        : null;

      return topLevelOrders;
    }
  ),

  uniqueOrdering: computed(
    "topCustomMetrics",
    "customMetrics.{[],@each}",
    "customMetrics.@each.{topLevel,order}",
    function() {
      let topLevelOrders = this.get("customMetrics")
        .filter(metric => {
          return metric.topLevel;
        })
        .map(metric => {
          return metric.order;
        });
      let uniqueOrders = new Set(topLevelOrders);

      console.log(
        "unique order: ",
        topLevelOrders.length === uniqueOrders.size
      );

      console.log("order: ", this.get("order"));

      return topLevelOrders.length === uniqueOrders.size;
    }
  ),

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
            customMetric.topLevel = true;

            let payload = { customMetric: customMetric };
            this.store.pushPayload("custom-metric", payload);

            this.get("customMetrics").pushObject(customMetric);
          },
          error => {
            this.get("toast").toast({ response: error });
          }
        );
    },

    addMetricToGroup(metric) {
      let editing = this.get("editing")[0];

      if (editing && editing.type == "custom") {
        let customMetric = this.get("customMetrics").filter(metric => {
          return metric.id === editing.id;
        })[0];

        let type = "metric";
        if (metric.custom) {
          type = "custom";
        }
        if (metric.user_defined) {
          type = "user_defined";
        }
        if (customMetric) {
          customMetric.formula.pushObject({
            id: metric.id,
            name: metric.name,
            type: type
          });
          this.save(customMetric);
        }
      } else {
        this.get("toast").toast({ message: "Please pick a group." });
      }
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
      let didCancel = this.get("grouping").delete(
        metric,
        "grouping=" + this.get("groupingName")
      );

      if (!didCancel) {
        let index = this.get("customMetrics").indexOf(metric);
        let shift = 0;

        // metric.formula.forEach((formulaMetric, index) => {
        //   let subMetric = this.get("customMetrics").find(metric => {
        //     return metric.id === formulaMetric.id;
        //   });

        //   if (subMetric) {
        //     set(subMetric, "topLevel", true);
        //     set(subMetric, "name", formulaMetric.name);
        //     set(subMetric, "order", metric.order + index);
        //     shift++;
        //   }
        // });

        const formulaPromises = metric.formula.map((formulaMetric, index) => {
          let subMetric = this.get("customMetrics").find(metric => {
            return metric.id === formulaMetric.id;
          });

          if (subMetric) {
            set(subMetric, "topLevel", true);
            set(subMetric, "name", formulaMetric.name);
            set(subMetric, "order", metric.order + index);
            shift++;
          }
        })

        Promise.all(formulaPromises).then(() =>{
          this.get("customMetrics").removeObject(metric);
          this.set("editing", []);

          if (!this.get("uniqueOrdering")) {
            console.log("ordering conflict!!");

            let shiftedMetrics = this.get("customMetrics").slice(index + shift);

            shiftedMetrics.forEach(metric => {
              set(metric, "order", metric.order + shift);
            });
          }
        })
      }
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

    moveDown: function(metric) {
      var currentOrder = metric.order;
      var next = this.get("topCustomMetrics")[currentOrder];
      if (next) {
        set(metric, "order", currentOrder + 1);
        this.save(metric);
        set(next, "order", currentOrder);
        this.save(next);
        this.set("reloadSort", this.get("random").hex(10));
      }

      if (!this.get("uniqueOrdering")) {
        console.log("ordering conflict!!")
      }
    },

    moveTo: function(metric, popover) {
      this.get("grouping").moveTo(
        metric,
        this.get("editing"),
        this.get("customMetrics"),
        "grouping=" + this.get("groupingName")
      );

      this.set("editing", []);
      this.get("spacer").setHeight();

      this.set("reloadSort", this.get("random").hex(10));

      popover.close();
    },

    moveUp: function(metric) {
      let currentOrder = metric.order;

      if (metric.order > 1) {
        let before = this.get("topCustomMetrics")[currentOrder - 2];
        if (before) {
          set(metric, "order", currentOrder - 1);
          this.save(metric);
          set(before, "order", currentOrder);
          this.save(before);
        }
        this.set("reloadSort", this.get("random").hex(10));
      }

      if (!this.get("uniqueOrdering")) {
        console.log("ordering conflict!!")
      }
    },

    saveDetails() {
      if (this.get("isNew")) {
        this.send("addGroup");
        this.set("isNew", null);
      } else {
        this.set("showEditDetailsModal", false);
        let changes = this.get("model.grouping.value").changedAttributes().name;
        if (changes) {
          this.updateGroupingName(changes[0]);
        }
      }
    },

    toggleMetricEditing: function(metric) {
      let included = this.get("editing").filter(editingMetric => {
        return (
          editingMetric.id === metric.id && editingMetric.type === metric.type
        );
      })[0];

      if (included) {
        this.get("editing").removeObject(included);
      } else {
        this.get("editing").pushObject(metric);
      }

      this.get("spacer").setHeight();
    }
  },

  save: function(customMetric) {
    this.get("ajax")
      .put(
        "/i2/custom_metrics/" +
          customMetric.id +
          "?grouping=" +
          this.get("groupingName"),
        customMetric
      )
      .then(
        response => {
          set(customMetric, "formula", response.custom_metric.formula);
          set(
            customMetric,
            "formulaString",
            response.custom_metric.formulaString
          );
        },
        () => {}
      );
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
