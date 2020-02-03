import Component from "@ember/component";
import { computed, set } from "@ember/object";
import { inject as service } from "@ember/service";

export default Component.extend({
  ajax: service(),

  dateDisplay: service(),

  user: service(),

  tagName: "",

  print: false,

  showObject: false,

  data: computed("dashboardData.@each", function() {
    if (this.dashboardData) {
      var objectID = this.get("object.id");
      return this.dashboardData.filter(function(d) {
        return d.id == objectID;
      })[0];
    } else {
      return null;
    }
  }),

  goals: computed("goals.[]", "data", "object.display_increment", "object.data.rows.length", function() {
    if (this.dashboardGoals && this.data && this.data.rows.length > 0) {
      let self = this;
      return this.dashboardGoals.filter(function(goal) {
        // ensure that goals are in the same increment as blocks
        if (goal.displayIncrement !== self.object.display_increment) {
          return null;
        }
        // get all metric ids on block
        let dataMetricIds = self.data.rows.map(row => {
          return row.metric.metric_id;
        });
        // is goal metric on block? r
        return dataMetricIds.includes(goal.metricId);
      });
    } else {
      return null;
    }
  }),

  objectId: computed("object.id", function() {
    if (this.print) {
      return `${this.get("object.id")}-print`;
    } else {
      return this.get("object.id");
    }
  }),

  actions: {
    editCell: function(cellRef) {
      this.editCell(cellRef);
    },
    editObject: function(id) {
      this.editObject(id);
    },
    editRowFormula: function(id) {
      this.editRowFormula(this.object.id, id);
    },
    export: function() {
      if (this.object.kind == "sheet") {
        this.exportSheetCSV();
      } else {
        this.exportCSV();
      }
    },
    getMetrics(filter) { this.getMetrics(filter); },
    sizeUp: function() {
      var size = this.get("object.size");
      if (
        (size < 5 && !["sheet", "table"].includes(this.object.kind)) ||
        size < 4
      ) {
        this.saveField("size", size + 1);
      }
    },
    sizeDown: function() {
      var size = this.get("object.size");
      if (size > 1) {
        this.saveField("size", size - 1);
      }
    },
    toggleInfo: function() {
      this.set("showInfo", !this.get("showInfo"));
    }
  },

  saveField: function(field, value) {
    var sid = this.get("dashboard.sid");
    var object = {};
    object[field] = value;
    var data = { object: object };
    this.get("ajax")
      .put("/i2/dashboards/" + sid + "/objects/" + this.get("object.id"), data)
      .then(
        response => {
          set(this.get("object"), field, response.object[field]);
        },
        () => {}
      );
  },

  exportCSV: function() {
    var name = this.object.name || "Undefined";
    var rows = [];
    var dates = [];
    for (var a = 0; a < this.data.dates.length; a++) {
      dates.pushObject(this.data.dates[a]);
    }
    dates.unshiftObject(""); // add blank into dates
    rows.pushObject(dates);
    for (var i = 0; i < this.object.rows.length; i++) {
      var rowData = [];
      var row = this.object.rows[i];
      var data = this.data.rows.filter(function(r) {
        return r.id == row.id;
      })[0];
      rowData.pushObject('"' + row.name + '"');
      for (var j = 0; j < data.values.length; j++) {
        var value = data.values[j];
        rowData.pushObject(value.value);
      }
      rows.pushObject(rowData);
      if (row.showChildren) {
        for (var k = 0; k < data.formula.length; k++) {
          var childData = [];
          var formula = data.formula[k];
          childData.pushObject(formula.name);
          for (var l = 0; l < formula.values.length; l++) {
            var cValue = formula.values[l];
            childData.pushObject(cValue[1]);
          }
          rows.pushObject(childData);
        }
      }
    }

    this.rowsToCSV(rows, name);
  },

  exportSheetCSV: function() {
    var name = this.object.name || "Undefined";
    var rows = [];
    // Push Columns
    var names = [];
    for (var z = 0; z < this.data.dates.length; z++) {
      for (var y = 0; y < this.object.columns.length; y++) {
        names.pushObject(this.object.columns[y].name);
      }
    }
    // Row Totals
    if (this.object.rowTotals) {
      // Multi Period Row per Column total
      if (this.data.dates.length > 1) {
        for (var y = 0; y < this.object.columns.length; y++) {
          names.pushObject(this.object.columns[y].name + " Total");
        }
      }
    }
    names.unshift("");
    rows.pushObject(names);
    // Add in Dates for Multi-Period Sheets
    if (this.data.dates.length > 1) {
      var dates = [""];
      for (var x = 0; x < this.data.dates.length; x++) {
        for (var w = 0; w < this.object.columns.length; w++) {
          dates.pushObject(
            this.dateDisplay.dateFor(this.data.dates[x], this.object)
          );
        }
      }
      rows.pushObject(dates);
    }
    // Add in Rows
    for (var a = 0; a < this.object.rows.length; a++) {
      var csvRow = [];
      var row = this.object.rows[a];
      // Add Row Name
      csvRow.pushObject('"' + (row.name || "") + '"');
      // Add Columns
      var column;
      for (var i = 0; i < this.data.dates.length; i++) {
        for (var b = 0; b < this.object.columns.length; b++) {
          column = this.object.columns[b];
          var cells = this.object.cells
            .filter(function(c) {
              return c.row_id == row.id && c.column_id == column.id;
            })
            .mapBy("id");
          if (cells.length > 0) {
            var cellsData = this.data.cells.filter(function(c) {
              return cells.includes(c.id);
            });
            if (cellsData[0] && cellsData[0].values.length > 0) {
              csvRow.pushObject(cellsData[0].values[i].value);
            } else {
              csvRow.pushObject("");
            }
          } else {
            csvRow.pushObject("");
          }
        }
      }
      // Row Totals
      if (this.object.rowTotals) {
        // Multi Period Row per Column total
        if (this.data.dates.length > 1) {
          for (var j = 0; j < this.object.columns.length; j++) {
            column = this.object.columns[j];
            var rowColumnCells = this.object.cells
              .filter(function(c) {
                return c.row_id == row.id && c.column_id == column.id;
              })
              .mapBy("id");
            var dataCells = this.data.cells
              .filter(function(c) {
                return rowColumnCells.includes(c.id);
              })
              .map(function(c) {
                return c.values.map(function(v) {
                  return v.value;
                });
              });
            csvRow.pushObject(
              this.data.dates
                .map(function(n, i) {
                  return dataCells.reduce(function(a, b) {
                    return a + b[i];
                  }, 0);
                })
                .reduce(function(a, b) {
                  return a + b;
                }, 0)
                .toPrecision()
            );
          }
        } else {
          // Normal rowTotals
          csvRow.pushObject(
            csvRow
              .reduce(function(a, b) {
                return a + Number(b);
              }, 0)
              .toPrecision()
          );
        }
      }
      rows.pushObject(csvRow);
    }
    this.rowsToCSV(rows, name);
  },

  rowsToCSV: function(rows, name = "") {
    let csvContent = "data:text/csv;charset=utf-8,";

    rows.forEach(function(rowArray) {
      let row = rowArray.join(",").replace(/#/, "");
      csvContent += row + "\r\n";
    });

    var encodedUri = encodeURI(csvContent);
    var link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", name + ".csv");
    document.body.appendChild(link);
    link.click();
  }
});
