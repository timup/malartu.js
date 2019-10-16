import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  dateDisplay: service(),
  user: service(),
  displayRows: [],
  data: computed("objectData", function() {
    return this.objectData;
  }),
  nextToDate: computed("data", function() {
    if(this.data){
      var row = this.data.rows.filter(function(d) {
        return d.values.length > 0;
      })[0];
      if(row) {
        return row.values.mapBy("nextToDate");
      }else{
        return [];
      }
    }else{
      return [];
    }
  }),
  hasNextToDate: computed("data", function() {
    var dates = this.nextToDate;
    if((dates || []).length == 0) { return false; }
    var hasNull = (dates || []).filter(function(d) {
      return d == null;
    });
    console.log(hasNull);
    return hasNull.length == 0;
  }),
  nextToObjects: computed("object.{rows.length,period,display_increment}", function() {
    var def = this.object.display_increment;
    console.log();
    return this.object.rows.map(function(row) {
      if(row.nextTo){
        return {display_increment: row.nextTo.display_increment || def};
      }else{
        return {display_increment: def};
      }
    });
  }),
  objectRows: computed("object", "object.rows.length", "objectData", function() {
    if(!this.object.topX || this.object.topX <= 0){
      return this.object.rows;
    }else{
      var topX = this.object.topX;
      var objectRows = this.object.rows;
      var rows = this.data.rows.sort(function(r, z) {
        return r.values[0].value - z.values[0].value;
      }).reverse().slice(0, topX).map(function(r) {
        return objectRows.filter(function(oR) {
          return r.id == oR.id;
        })[0];
      });
      return rows;
    }
  }),
  datesFormatted: computed("data", function() {
    var tableView = this;
    return this.get("data.dates").map(function(date){
      return tableView.dateDisplay.dateFor(date, tableView.object);
    });
  }),
  max: computed("object.{rows,updated}", function() {
    var columns = this.get("object.rows").map(function(r) {
      var columns = 1;
      if(r.nextTo) {
        columns += 1;
        if(r.nextTo.variance) { columns += 1; }
        if(r.nextTo.variancePercent) { columns += 1; }
      }
      return columns;
    }).sort();
    return columns[columns.length - 1];
  }),
  actions: {
    dropdown: function(rowID) {
      var row = this.get("object.rows").filter(function(r) {
        return r.id == rowID;
      })[0];
      set(row, "showChildren", !row.showChildren);
    },
  },
});
