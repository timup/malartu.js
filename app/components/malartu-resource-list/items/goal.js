import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

import layout from "../../../templates/components/malartu-resource-list/items/goal";

export default Component.extend({

  ajax: service(),

  tagName: "",

  layout,

  item: null,

  itemId: null,

  previousValue: "",

  accessibilityLabel: computed("item.name", function() {
    return `Edit ${this.get("item.name")} goal`;
  }).readOnly(),

  period: computed("item.displayIncrement", function() {
    switch (this.get("item.displayIncrement")) {
      case "year":
        return "yearly";
      case "month":
        return "monthly";
      case "quarter":
        return "quarterly";
      case "week":
        return "weekly";
      case "day":
        return "daily";
      default:
        return this.get("item.displayIncrement");
    }
  }),

  previousSign: computed("previous", function() {
    if (this.operator === "greater") {
      if (this.previous >= this.item.green) {
        return "positive";
      } else {
        return "negative";
      }
    } else {
      if (this.previous <= this.item.green) {
        return "positive";
      } else {
        return "negative";
      }
    }
  }),

  // previousValue: computed("item", function() {

  //   this.ajax.request(`/i2/goals/${this.item.id}/data`).then(response => {
  //     let previousValue = response.value;
  //     return previousValue;
  //   })

  //   // return this.get("item.previousValue")
  //   //   ? this.get("item.previousValue")
  //   //   : "-";
  // }),

  operator: computed("item.operator", function() {
    return this.item.operator;
  }),

  url: computed("item", function() {
    return `/${this.item.id}/edit`;
  }),

  actions: {
    edit(goalId) {
      return this.shortcutAction(goalId);
    }
  },

  didInsertElement() {
    this._super(...arguments);
    let self = this;
    self.ajax.request(`/i2/goals/${this.item.id}/data`).then(response => {
      let previousValue = response.value;
      self.set('previousValue', previousValue);
    });
  }
});
