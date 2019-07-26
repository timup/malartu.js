import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  number: computed("objectData", function() {
    if(this.get("objectData").rows && this.get("objectData").rows.length > 0){
      var row = this.get("objectData").rows[0];
      return row.values[0].value;
    }
  }),
  nextTo: computed("objectData", function() {
    if(this.get("objectData").rows && this.get("objectData").rows.length > 0){
      var row = this.get("objectData").rows[0];
      if(row.nextTo){
        return row.values[0].nextTo;
      }else{
        return null;
      }
    }
  }),

  nextToLabel: computed("objectData", function() {
    if(this.get("objectData").rows && this.get("objectData").rows.length > 0){
      var row = this.get("objectData").rows[0];
      if(row.nextTo){
        if(row.nextTo.budget){
          return "Budget";
        }else{
          return row.values[0].nextToDate;
        }
      }else{
        return null;
      }
    }
  }),
});
