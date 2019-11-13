import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  row: null,

  date: null,

  data: null,

  type: null,

  decimalPlaces: null,

  goal: null,

  goalVariation: computed("goal", function() {
    let goal = this.goal;
    if (goal) {
      let dataRow = this.data.rows.find(row => {
        return row.id === this.row.id;
      }, this);

      let valueObject = dataRow.values.find(value => {
        return value.date === this.date;
      }, this);

      let { value } = valueObject;

      if (value >= goal.green) {
        return "positive";
      } else if (value <= goal.red) {
        return "negative";
      } else {
        return null;
      }
    } else {
      return null;
    }
  })
});
