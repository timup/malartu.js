import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "",

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  priceInDollars: computed("item.price", function() {
    debugger;
    return this.item.price / 100;
  }),

  costKey: computed("item.description", function() {
    return this.item.description
      .replace("Monthly cost for ", "")
      .replace(" clients", "");
  })
});
