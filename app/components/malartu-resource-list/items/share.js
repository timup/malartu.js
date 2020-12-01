import Component from "@ember/component";

export default Component.extend({
  actions: {
    handleUpdateShare(field, value) {
      let id = this.itemId;
      this.updateShare(id, field, value);
    },
    delete() {
      let id = this.itemId;
      this.deleteShare(id);
    }

  }
});
