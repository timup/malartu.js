import Component from "@ember/component";
import { computed } from "@ember/object";

import layout from "../../../templates/components/malartu-resource-list/items/goal";

export default Component.extend({
  tagName: "",

  layout,

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  accessibilityLabel: computed("item.name", function() {
    return `View details for ${this.get("item.name")}`;
  }).readOnly(),

  previous: computed("item", function() {
    // const goal = this.store.query("goal", { filter: { rid: this.item.rid } });
    // return goal.previousValue

    return 12345
  }),

  previousSign: computed("previous", function() {
    if (this.operator === 'greater') {
      if (this.previous >= this.item.green) {
        return 'positive'
      } else {
       return 'negative'
      }
    } else {
      if (this.previous <= this.item.green) {
        return 'positive'
      } else {
       return 'negative'
      }
    }
  }),

  operator: computed('item.operator', function() {
    return this.item.operator
  }),

  url: computed("item", function() {
    return `/${this.item.id}/edit`;
  }),

  actions: {
    edit(goalId) {
      return this.shortcutAction(goalId);
    }
  }
});
