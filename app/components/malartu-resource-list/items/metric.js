import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "",

  item: null,

  itemId: null,

  accessibilityLabel: computed("item.name", function () {
    return `Metric ${this.item.name}`;
  }).readOnly(),

});
