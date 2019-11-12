import Component from "@ember/component";
import { computed } from "@ember/object";
import moment from "moment";

import layout from "../../../templates/components/malartu-resource-list/items/snapshot";

export default Component.extend({
  tagName: "",

  layout,

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  accessibilityLabel: computed("createdAt", function() {
    return `View snapshot from ${this.get("createdAt")}`;
  }).readOnly(),

  createdAt: computed("item.createdAt", function() {
    return moment(this.item.createdAt).format("LLL");
  }),

  actions: {
    edit(goalId) {
      return this.shortcutAction(goalId);
    }
  }
});