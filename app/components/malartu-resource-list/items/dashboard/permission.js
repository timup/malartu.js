import Component from "@ember/component";
import { computed } from "@ember/object";
import layout from "../../../../templates/components/malartu-resource-list/items/dashboard/permission";

export default Component.extend({
  tagName: "",

  layout,

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  accessibilityLabel: computed("userName", function() {
    return `View details for ${this.get("userName")}`;
  }).readOnly(),

  userName: computed("item.name", function() {
    let name = this.item.name;
    if (name === " ") {
      return null;
    } else {
      return name;
    }
  }),

  actions: {
    handleUpdatePermission(value) {
      let id = this.get("itemId");
      this.updatePermission(id, value);
    },

    delete() {
      this.item.destroyRecord({
        adapterOptions: { dashboardSid: this.get("dashboardSid") }
      });
    }
  }
});
