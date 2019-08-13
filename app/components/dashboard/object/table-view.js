import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  dateDisplay: service(),
  user: service(),
  displayRows: [],
  data: computed("objectData", function() {
    return this.get("objectData");
  }),
  datesFormatted: computed("data", function() {
    var tableView = this;
    return this.get("data.dates").map(function(date){
      return tableView.dateDisplay.dateFor(date, tableView.object);
    });
  }),
  max: computed("object.rows", "object.updated", function() {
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
