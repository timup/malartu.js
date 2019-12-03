import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  userName: computed("item.name", function() {
    let name = this.item.name;
    if (name === " ") {
      return null;
    } else {
      return name;
    }
  }),

  actions: {
    editUser(id) {
      this.editUser(id);
    }
  }
});
