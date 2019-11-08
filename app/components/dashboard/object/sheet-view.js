import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  data: computed("objectData", "object.cells.@each", function() {
    return this.get("objectData");
  }),
  increments: computed("objectData", function() {
    var number = 1;
    if(this.objectData && this.objectData.dates && this.objectData.dates.length > 0){
      number = this.objectData.dates.length;
    }
    var increments = [];
    for (var i = 0; i < number; i++) {
      increments.pushObject(i);
    }
    return increments;
  }),
  columnTotals: computed("objectData", "object.decimalPlaces", function() {
    var cells = this.object.cells;
    var totals = {};
    for (var i = 0; i < this.object.columns.length; i++) {
      var column = this.object.columns[i];
      totals[column.id] = 0.0;
    }
    var component = this;
    if(this.objectData){
      for (var j = 0; j < this.objectData.cells.length; j++) {
        var data = this.objectData.cells[j];
        var cell = cells.filter(function(c) {
          return c.id == data.id;
        })[0];
        if(cell){
          var row =  this.object.rows.filter(function(r) { return cell.row_id == r.id; })[0];
          if(row) {
            var nth = Math.pow(10, (component.object.decimalPlaces || 0));
            totals[cell.column_id] = Math.round((data.values[0].value + totals[cell.column_id]) * nth) / nth;
          }
        }
      }
    }
    return totals;
  }),
  rowTotals: computed("objectData", "object.decimalPlaces", function() {
    var cells = this.object.cells;
    var totals = {};
    for (var i = 0; i < this.object.rows.length; i++) {
      var row = this.object.rows[i];
      totals[row.id] = 0.0;
    }
    var component = this;
    if(this.objectData){
      for (var j = 0; j < this.objectData.cells.length; j++) {
        var data = this.objectData.cells[j];
        var cell = cells.filter(function(c) {
          return c.id == data.id;
        })[0];
        if(cell){
          var column =  this.object.columns.filter(function(r) { return cell.column_id == r.id; })[0];
          if(column) {
            var nth = Math.pow(10, (component.object.decimalPlaces || 0));
            totals[cell.row_id] = Math.round((data.values[0].value + totals[cell.row_id]) * nth) / nth;
          }
        }
      }
    }
    return totals;
  }),
  columnRowTotal: computed("objectData", "object.decimalPlaces", function() {
    var sheetView = this;
    var cells = sheetView.object.cells;
    var data = {};
    for (var i = 0; i < sheetView.object.rows.length; i++) {
      var row = sheetView.object.rows[i];
      var rowColumns = {};
      for (var j = 0; j < sheetView.object.columns.length; j++) {
        var column = sheetView.object.columns[j];
        var rowColumnCells = cells.filter(function(c) {
          return c.row_id == row.id && c.column_id == column.id;
        }).mapBy("id");
        var dataCells = sheetView.objectData.cells.filter(function(c) {
          return rowColumnCells.includes(c.id);
        }).map(function(c) {
          return c.values.map(function(v) { return v.value; });
        });
        var increments = sheetView.increments;
        rowColumns[column.id] = increments.map(function(i, h) {
          return dataCells.reduce(function(a, b) { return a + b[i]; }, 0);
        }).reduce(function(a, b) { return a + b; }, 0);
      }
      data[row.id] = rowColumns;
    }
    return data;
  }),
  actions: {
    editCell: function(object, row, column) {
      this.editCell({objectID: object.id, rowID: row.id, columnID: column.id});
    },
    stopEditingCell: function() { this.editCell(null); },
    removeCell(row, column) {
      if(!confirm('Are you sure? This can not be undone.')) { return true; } else{
        var base =
          "/i2/dashboards/" +
          this.dashboard.sid +
          "/objects/" +
          this.object.id;
        var cell = this.object.cells.filter(function(c) {
          return c.row_id == row.id && c.column_id == column.id;
        })[0];
        this.get("ajax")
          .delete(base + "/cells/" + row.id + "/" + column.id)
          .then(() => {
            this.object.cells.removeObject(cell);
            this.set("editingCell", null);
            console.log(this.object.cells);
          },
          e => {
            this.get("toast").toast({ response: e });
          });
      }
    }
  }
});
