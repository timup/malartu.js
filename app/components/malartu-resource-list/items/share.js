import Component from "@ember/component";

export default Component.extend({
  actions: {
    handleUpdateShare(field, value) {
      let id = this.get("itemId");
      this.updateShare(id, field, value);
    },
    delete() {
      let id = this.get("itemId");
      this.deleteShare(id);
    }

  }
});
