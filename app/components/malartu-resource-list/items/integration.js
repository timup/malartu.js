import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "",

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  timeFrameString: computed("item.timeframe.[]", function() {
    return (
      this.item.timeframes.slice(0, -2).join(", ") +
      (this.item.timeframes.slice(0, -2).length ? ", " : "") +
      this.item.timeframes
        .slice(-2)
        .join(this.item.timeframes.length === 2 ? " and " : ", and ")
    );
  }),

  actions: {
    returnNull() {
      return null;
    }
  }
});
