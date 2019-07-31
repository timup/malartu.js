import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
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

  variance: computed("number", "nextTo", function() {
    var variance = (this.get("number") - this.get("nextTo")) / this.get("nextTo") * 100;
    console.log(variance);
    if(isFinite(variance)){
      return Math.round(variance * 100) / 100;
    }else{
      return 0;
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
