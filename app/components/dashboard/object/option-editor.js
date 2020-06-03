import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, set, observer } from "@ember/object";
import { later } from "@ember/runloop";
import { task } from "ember-concurrency";
import config from "malartu-frontend/config/environment";

export default Component.extend({
  ajax: service(),

  dashboards: service(),

  random: service(),

  toast: service(),

  user: service(),

  showForecastList: false,

  showBlockOptions: true,

  showColumns: true,

  showRows: true,

  environment: computed(function () {
    return config.APP.environment;
  }),

  singlePeriod: computed("objectData.dates", function () {
    return this.objectData.dates.length <= 1;
  }),

  didInsertElement: function () {
    this.set("showCustomDates", this.object.period.includes(","));
    var editor = this;
    later(function () {
      editor.sortColumns();
      editor.sortRows();
    }, 200);
  },
  beginAtZero: observer("object.beginAtZero", function () {
    this.send("setField", "beginAtZero", this.get("object.beginAtZero"));
  }),
  budget: observer("object.budget", function () {
    this.send("setField", "budget", this.get("object.budget"));
  }),
  rowTotals: observer("object.rowTotals", function () {
    this.send("setField", "rowTotals", this.get("object.rowTotals"));
  }),
  columnTotals: observer("object.columnTotals", function () {
    this.send("setField", "columnTotals", this.get("object.columnTotals"));
  }),
  hideLabels: observer("object.hideLabels", function () {
    this.send("setField", "hideLabels", this.get("object.hideLabels"));
  }),
  formatBy: observer("object.formatBy", function () {
    this.send("setField", "formatBy", this.get("object.formatBy"));
  }),
  showDates: observer("object.showDates", function () {
    this.send("setField", "showDates", this.get("object.showDates"));
  }),
  showGoal: observer("object.showGoal", function () {
    this.send("setField", "showGoal", this.get("object.showGoal"));
  }),
  variance: observer("object.variance", function () {
    this.send("setField", "variance", this.get("object.variance"));
  }),
  variancePercent: observer("object.variancePercent", function () {
    this.send(
      "setField",
      "variancePercent",
      this.get("object.variancePercent")
    );
  }),
  customFromDate: computed("object.period", function () {
    var period = this.object.period || "";
    if (period.includes(",")) {
      return period.split(",")[0];
    }
  }),
  customToDate: computed("object.period", function () {
    var period = this.object.period || "";
    if (period.includes(",")) {
      return period.split(",")[1];
    }
  }),
  orderedTask: task(function* (fnc, params) {
    let val = yield this[fnc](...params);
    return val;
  }).enqueue(),

  forecastList: computed("dashboards.forecasts.@each", function () {
    var dashboard = this.dashboard;
    return this.dashboards.forecasts
      .filter(function (f) {
        return dashboard.sid != f.sid;
      })
      .map(function (f) {
        return { value: f.sid, label: f.name };
      });
  }),

  add(plural) {
    var sid = this.get("dashboard.sid");
    return this.get("ajax")
      .post(
        "/i2/dashboards/" +
          sid +
          "/objects/" +
          this.get("object.id") +
          "/" +
          plural
      )
      .then(
        (response) => {
          set(this.get("object"), plural, response.object[plural]);
          return response;
        },
        () => {}
      );
  },
  actions: {
    add: function (plural) {
      this.orderedTask.perform("add", [plural]);
    },
    addBlackRow: function () {
      var row = { name: "", metric: {} };
      var base =
        "/i2/dashboards/" +
        this.get("dashboard.sid") +
        "/objects/" +
        this.get("object.id");
      this.get("ajax")
        .post(base + "/rows", { row: row })
        .then(
          (r) => {
            this.get("object.rows").pushObject(
              r.object.rows[r.object.rows.length - 1]
            );
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },
    setField: function (field, value) {
      this.saveField(field, value);
    },
    setKind: function (value) {
      this.saveField("kind", value);
    },

    setName: function (event) {
      this.saveField("name", event.target.value);
    },

    setPeriod: function (value) {
      this.set("showCustomDates", value == "custom");
      if (value != "custom") {
        this.saveField("period", value);
      }
    },
    setCustomDate: function () {
      var from = document.getElementById("customFrom");
      var to = document.getElementById("customTo");
      if (from && to && from.value && to.value) {
        this.saveField("period", from.value + "," + to.value);
      }
    },
    setIncrement: function (value) {
      this.saveField("display_increment", value);
    },
    setAxisType: function (value) {
      this.saveField("axisLabelType", value);
    },
    showOptions: function (id) {
      this.set("showOptionsFor", id);
      this.set("copies", null);
    },

    showCopies: function (row) {
      var cell;
      if (this.object.kind == "sheet") {
        cell = this.object.cells.filter(function (c) {
          return c.row_id == row.id && c.metric.metric_id;
        })[0];
      } else {
        cell = this.object.rows[0];
      }
      this.get("ajax")
        .request("/i2/metrics/" + cell.metric.metric_id + "/copies")
        .then(
          (r) => {
            this.set("copies", r.metrics);
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },
    removeColumn: function (id) {
      if (!confirm("Are you sure? This action cannot be undone.")) {
        return true;
      } else {
        var sid = this.get("dashboard.sid");
        this.get("ajax")
          .delete(
            "/i2/dashboards/" +
              sid +
              "/objects/" +
              this.get("object.id") +
              "/columns/" +
              id
          )
          .then(
            () => {
              var column = this.get("object.columns").filter(function (o) {
                return o.id == id;
              })[0];
              if (column) {
                this.get("object.columns").removeObject(column);
                this.set("object.updated", this.get("random").hex(10));
              }
            },
            () => {}
          );
      }
    },
    removeRow: function (id) {
      if (!confirm("Are you sure? This action cannot be undone.")) {
        return true;
      } else {
        var sid = this.get("dashboard.sid");
        this.get("ajax")
          .delete(
            "/i2/dashboards/" +
              sid +
              "/objects/" +
              this.get("object.id") +
              "/rows/" +
              id
          )
          .then(
            () => {
              var row = this.get("object.rows").filter(function (o) {
                return o.id == id;
              })[0];
              if (row) {
                this.get("object.rows").removeObject(row);
                this.set("object.updated", this.get("random").hex(10));
              }
            },
            () => {}
          );
      }
    },
    setColumnField: function (id, field, value) {
      this.orderedTask.perform("saveDirectionalField", [
        "column",
        id,
        field,
        value,
      ]);
    },
    setRowField: function (id, field, value) {
      this.orderedTask.perform("saveDirectionalField", [
        "row",
        id,
        field,
        value,
      ]);
    },

    copyRowFor: function (row, name) {
      var sid = this.get("dashboard.sid");
      var component = this;
      this.get("ajax")
        .post(
          "/i2/dashboards/" +
            sid +
            "/objects/" +
            this.get("object.id") +
            "/rows/" +
            row.id +
            "/copy",
          { replaceWith: name }
        )
        .then(
          (response) => {
            var cells = response.copies;
            var dup = Object.assign({}, row);
            dup.name = name;
            dup.id = null;
            component
              .get("ajax")
              .post(
                "/i2/dashboards/" +
                  sid +
                  "/objects/" +
                  component.get("object.id") +
                  "/rows",
                { row: dup }
              )
              .then(
                (rowResponse) => {
                  set(component.get("object"), "rows", rowResponse.object.rows);
                  row =
                    rowResponse.object.rows[rowResponse.object.rows.length - 1];
                  for (var i = 0; i < cells.length; i++) {
                    var cell = cells[i];
                    cell.row_id = row.id;
                    component.object.cells.pushObject(cell);
                  }
                  this.saveField("cells", component.object.cells);
                },
                (e) => {
                  this.get("toast").toast({ response: e });
                }
              );
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },
    copyFor: function (name) {
      var sid = this.get("dashboard.sid");
      var component = this;
      var dup = Object.assign({}, this.object);
      dup.name = name;
      dup.id = null;
      dup.rows = [];
      this.get("ajax")
        .post(
          "/i2/dashboards/" +
            sid +
            "/objects/" +
            this.object.id +
            "/rows/" +
            this.object.rows[0].id +
            "/copy",
          { replaceWith: name }
        )
        .then(
          (response) => {
            for (var i = 0; i < response.copies.length; i++) {
              var row = response.copies[i];
              dup.rows.pushObject(row);
            }

            var params = { object: dup };
            component
              .get("ajax")
              .post("/i2/dashboards/" + sid + "/objects", params)
              .then(
                (response) => {
                  var object = response.object;
                  this.dashboard.objects.pushObject(object);
                  this.editObject(object.id);
                  this.getMetrics(this.get("editingObject.id")); // fetch object
                },
                (e) => {
                  this.get("toast").toast({ response: e });
                }
              );
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    toggleForecast(a) {
      var existing = Object.assign([], this.object.forecasts);
      let difference = a.filter((x) => !existing.includes(x));
      let removed = existing.filter((x) => !a.includes(x));
      if (difference[0]) {
        existing.pushObject(difference[0]);
      }
      if (removed[0]) {
        existing.removeObject(removed[0]);
      }

      this.orderedTask.perform("saveField", ["forecasts", existing]);
    },
    toggleForecastList() {
      this.set("showForecastList", !this.showForecastList);
    },

    toggle(field) {
      this.set(field, !this.get(field));
    },
  },

  saveField: function (field, value) {
    var sid = this.get("dashboard.sid");
    var object = {};
    object[field] = value;
    var data = { object: object };
    var overrides = [
      "alignment",
      "barType",
      "decimalPlaces",
      "lineType",
      "numberType",
      "showGoal",
      "nextTo",
    ];
    var bincr = this.get("object.display_increment");
    var bperiod = this.get("object.period");
    this.get("ajax")
      .put("/i2/dashboards/" + sid + "/objects/" + this.get("object.id"), data)
      .then(
        (response) => {
          // Reload Metrics
          if (
            bincr != response.object.display_increment ||
            bperiod != response.object.period ||
            ["budget", "prior", "cells", "forecasts"].includes(field)
          ) {
            this.getMetrics(this.get("object.id"));
          }
          // Update Variance fields from source
          if (["budget", "prior"].includes(field)) {
            set(this.get("object"), "variance", response.object.variance);
            set(
              this.get("object"),
              "variancePercent",
              response.object.variancePercent
            );
          }
          // Update any row override
          if (this.get("object.rows")) {
            this.get("object.rows").map(function (row) {
              var responseRow = response.object.rows.filter(function (r) {
                return r.id == row.id;
              })[0];
              if (responseRow) {
                for (var i = 0; i < overrides.length; i++) {
                  var field = overrides[i];
                  set(row, field, responseRow[field]);
                }
              }
            });
          }

          // Set the object value
          set(this.get("object"), field, response.object[field]);

          // TODO - need to diff old object with new object...
          // multiple fields could change, as in the case
          // of updating period... which affects display_increment

          // this is a hacky fix for now on period change
          if (field === "period") {
            set(
              this.get("object"),
              "display_increment",
              response.object["display_increment"]
            );
          }

          this.set("object.updated", this.get("random").hex(10));
        },
        () => {}
      );
  },
  saveDirectionalField(type, id, field, value) {
    var sid = this.get("dashboard.sid");
    var directional = {};
    directional[field] = value;
    var data = {};
    data[type] = directional;
    directional = this.get("object." + type + "s").filter(function (r) {
      return r.id == id;
    })[0];
    return this.get("ajax")
      .put(
        "/i2/dashboards/" +
          sid +
          "/objects/" +
          this.get("object.id") +
          "/" +
          type +
          "s/" +
          id,
        data
      )
      .then(
        (resp) => {
          if (directional) {
            set(directional, field, value);
          }
          if (["budget", "prior"].includes(field)) {
            set(this.get("object"), "cells", resp.object.cells);
            this.getMetrics(this.object.id); // fetch updated metrics for object
          }

          var overrides = [
            "alignment",
            "barType",
            "chartType",
            "decimalPlaces",
            "numberType",
            "showGoal",
          ];
          if (overrides.includes(field)) {
            set(this.get("object"), "updated", this.get("random").hex(10));
          }
          return resp;
        },
        () => {}
      );
  },

  sortObserver: observer(
    "showColumns",
    "showRows",
    "object.rows",
    "object.columns",
    "object",
    function () {
      var editor = this;
      later(function () {
        editor.sortColumns();
        editor.sortRows();
      }, 200);
    }
  ),
  sortColumns: function () {
    var sid = this.get("dashboard.sid");
    var objectColumnss = document.getElementById("objectColumns");
    var editor = this;
    if (objectColumnss) {
      Sortable.create(objectColumnss, {
        animation: 150,
        sort: true,
        onUpdate: function () {
          var columns = document.getElementsByClassName("objectColumn");
          var batch = [];
          for (var i = 0; i < columns.length; i++) {
            var column = columns[i];
            batch.pushObject({
              id: column.getAttribute("data-column-id"),
              order: i + 1,
            });
          }
          var data = { columns: batch };
          editor
            .get("ajax")
            .put(
              "/i2/dashboards/" +
                sid +
                "/objects/" +
                editor.get("object.id") +
                "/columns",
              data
            )
            .then(
              (response) => {
                set(editor.get("object"), "columns", response.object.columns);
              },
              () => {}
            );
        },
      });
    }
  },
  sortRows: function () {
    var sid = this.get("dashboard.sid");
    var objectRows = document.getElementById("objectRows");
    var editor = this;
    if (objectRows) {
      Sortable.create(objectRows, {
        animation: 150,
        sort: true,
        handle: ".row",
        onUpdate: function () {
          var rows = document.getElementsByClassName("objectRow");
          var batch = [];
          for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            batch.pushObject({
              id: row.getAttribute("data-row-id"),
              order: i + 1,
            });
          }
          var data = { rows: batch };
          editor
            .get("ajax")
            .put(
              "/i2/dashboards/" +
                sid +
                "/objects/" +
                editor.get("object.id") +
                "/rows",
              data
            )
            .then(
              (response) => {
                set(editor.get("object"), "rows", response.object.rows);
                editor.set("object.updated", editor.get("random").hex(10));
              },
              () => {}
            );
        },
      });
    }
  },
});
