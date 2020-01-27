import Component from "@ember/component";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";

export default Component.extend({
  user: service(),

  goal: computed("objectGoals", "object.{showGoal,display_increment,period}", function() {
    if (this.objectGoals && this.object.showGoal) {
      let self = this;
      
      let goal = this.objectGoals.find(goal => {
        return goal.displayIncrement === self.object.display_increment;
      })

      return goal;
    } else {
      return null;
    }
  }),

  goalVariation: computed("number", "goal", function() {
    const { goal, number } = this.getProperties("goal", "number");
    if (!goal) {
      return null;
    }

    if (goal.operator === "greater") {
      if (number >= goal.green) {
        return "positive";
      } else if (number <= goal.red) {
        return "negative";
      } else {
        return "neutral";
      }
    } else {
      if (number <= goal.green) {
        return "positive";
      } else if (number >= goal.red) {
        return "negative";
      } else {
        return "neutral";
      }
    }
  }),

  number: computed("objectData", function() {
    if (this.get("objectData").rows && this.get("objectData").rows.length > 0) {
      var row = this.get("objectData").rows[0];
      return row.values[0].value;
    }
  }),

  nextTo: computed("objectData", function() {
    if (this.get("objectData").rows && this.get("objectData").rows.length > 0) {
      var row = this.get("objectData").rows[0];
      if(row.nextTo){
        return row.values[0].nextTo[0];
      }else{
        return null;
      }
    }
  }),

  variance: computed("number", "nextTo", function() {
    var variance =
      ((this.get("number") - this.get("nextTo")) / this.get("nextTo")) * 100;
    if (isFinite(variance)) {
      return Math.round(variance * 100) / 100;
    } else {
      return 0;
    }
  }),

  nextToLabel: computed("objectData", function() {
    if (this.get("objectData").rows && this.get("objectData").rows.length > 0) {
      var row = this.get("objectData").rows[0];
      if(row.nextTo && row.nextTo[0]){
        if(row.nextTo[0].budget){
          return "Budget";
        }else{
          return row.values[0].nextToDate[0];
        }
      } else {
        return null;
      }
    }
  })
});
