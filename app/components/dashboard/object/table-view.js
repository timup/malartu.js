import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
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
  })

});
