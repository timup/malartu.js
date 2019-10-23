import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { task } from "ember-concurrency";

import layout from "../../../templates/components/malartu-resource-list/items/goal";

export default Component.extend({
  ajax: service(),

  tagName: "",

  layout,

  item: null,

  itemId: null,

  // previousValue: "",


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

  previousSign: computed("previousValue", "item.{green,red,operator}", function() {
    if (this.item.operator === "greater") {
      if (this.previousValue.value >= this.item.green) {
        return "positive";
      } else {
        return "negative";
      }
    } else {
      if (this.previousValue.value <= this.item.green) {
        return "positive";
      } else {
        return "negative";
      }
    }
  }),

  previousValue: computed("item.id", function() {
    if (this.get("item.id")) {
      return this.previousValueTask.perform(this.get("item.id"));
    } else {
      return { value: "-", isRunning: true };
    }
  }),

  // operator: computed("item.operator", function() {
  //   return this.item.operator;
  // }),

  url: computed("item", function() {
    return `/${this.item.id}/edit`;
  }),

  actions: {
    edit(goalId) {
      return this.shortcutAction(goalId);
    }
  },

  previousValueTask: task(function*(id) {
    let self = this;
    let previousValue;
    yield self.ajax
      .request(`/i2/goals/${this.get("item.id")}/data`)
      .then(response => {
        previousValue = response.value;
      });
    return previousValue;
  }).cancelOn("deactivate"),
});
