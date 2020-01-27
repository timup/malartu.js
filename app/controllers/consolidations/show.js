import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  ajax: service(),

  random: service(),

  user: service(),

  toast: service(),

  addingClient: false,

  building: false,

  mode: "consolidate", 

  isLoading: computed(
    "model.{clients.isRunning,consolidation.isRunning}",
    function() {
      let isLoading =
        this.get("model.clients.isRunning") ||
        this.get("model.consolidation.isRunning");

      return isLoading;
    }
  ),

  actions: {
    addClient: function() {
      this.toggleProperty("addingClient");
    },

    addToDashboard(dashboard) {
      var customMetrics = this.inOrder();
      let objects,
        rows = [];
      let addingAs = this.addingToAs;
      if (addingAs == "table") {
        rows = customMetrics
          .filter(function(m) {
            return m.topLevel;
          })
          .map(function(m) {
            let metric = {};
            if (m.id) {
              metric = {
                budget: false,
                custom: m.custom,
                forecast: null,
                metric_id: m.id,
                name: m.name,
                user_defined: false
              };
            }

            return {
              name: m.name,
              metric: metric,
              nextTo: []
            };
          });
        objects = [
          {
            name: this.model.consolidation.value.name,
            size: 4,
            display_increment: "year",
            rows: rows
          }
        ];
      } else if (addingAs == "nextTos") {
        let random = this.random;
        let columns = this.model.clients.value.map(function(c) {
          return {
            name: c.name,
            id: random.hex(20)
          };
        });
        rows = customMetrics.map(function(m) {
          let align = "left";
          if (!m.topLevel) {
            align = "left-indent";
          }
          return {
            nameAlignment: align,
            name: m.name,
            id: random.hex(20)
          };
        });

        let cells = customMetrics.map(function(m, rowI) {
          let row = rows[rowI];
          let clientMetrics = m.formula.filter(function(f) {
            return f.type !== "custom";
          });
          if (clientMetrics.length > 0) {
            return clientMetrics.map(function(f, colI) {
              if (f.id) {
                return {
                  metric: {
                    budget: false,
                    custom: false,
                    metric_id: f.id,
                    name: f.name,
                    user_defined: false
                  },
                  row_id: row.id,
                  column_id: columns[colI].id
                };
              } else {
                return null;
              }
            });
          } else {
            return null;
          }
        });

        let rows2 = customMetrics.map(function(m) {
          let align = "left";
          if (!m.topLevel) {
            align = "left-indent";
          }

          let metric = {
            budget: false,
            custom: m.custom,
            forecast: null,
            metric_id: m.id,
            name: m.name,
            user_defined: false
          };

          return {
            name: m.name,
            metric: metric,
            nextTo: [],
            nameAlignment: align
          };
        });

        objects = [
          {
            size: 2,
            display_increment: "year",
            name: "Workspaces",
            kind: "sheet",
            rows: rows,
            cells: cells
              .reduce((acc, val) => acc.concat(val), [])
              .reject(c => c == null),
            columns: columns
          },
          {
            size: 2,
            display_increment: "year",
            name: this.model.consolidation.value.name,
            hideLabels: true,
            rows: rows2
          }
        ];
      }

      // Build Objects
      this.set("building", true);
      this.get("ajax")
        .post("/i2/dashboards/" + dashboard + "/objects", {
          object: objects[0]
        })
        .then(
          () => {
            if (objects[1]) {
              this.get("ajax")
                .post("/i2/dashboards/" + dashboard + "/objects", {
                  object: objects[1]
                })
                .then(
                  () => {
                    this.set("building", false);
                    this.set("addingToAs", null);
                    this.transitionToRoute("/dashboards/" + dashboard);
                  },
                  e => {
                    this.toast.toast({ response: e });
                  }
                );
            } else {
              this.set("addingToAs", null);
              this.transitionToRoute("/dashboards/" + dashboard);
            }
          },
          e => {
            this.toast.toast({ response: e });
          }
        );
    },

    setMode: function(mode) {
      this.set("mode", mode);
    }
  },

  inOrder() {
    let customMetrics = this.get("customMetrics");

    let topLevel = customMetrics
      .filter(function(m) {
        return m.topLevel;
      })
      .sort(function(a, b) {
        return a.order - b.order;
      });

    let self = this;

    let ordered = [];

    topLevel.map(function(m) {
      self.metricsFor(m, ordered);
      return m;
    });

    return ordered;
  },

  metricsFor(metric, ordered) {
    let self = this;
    let customMetrics = this.get("customMetrics").sort();
    var allCustom = metric.formula
      .map(function(f) {
        return f.type == "custom";
      })
      .uniq()[0];
    ordered.pushObject(metric);
    if (allCustom) {
      return metric.formula.map(function(f) {
        let from = customMetrics.filter(function(m) {
          return m.id == f.id;
        })[0];
        return self.metricsFor(from, ordered);
      });
    } else {
      return metric;
    }
  }
});
