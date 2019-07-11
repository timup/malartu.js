import Component from '@ember/component';
import { computed, set } from '@ember/object';

export default Component.extend({
  displayRows: [],
  data: computed("objectData", function() {
    return this.get("objectData");
  }),
  max: computed("object.rows", function() {
    var columns = this.get("object.rows").map(function(r) {
      var columns = 1;
      if(r.showBudget) { columns += 1; }
      if(r.vsPrior) { columns += 1; }
      if(r.variance) { columns += 1; }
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
