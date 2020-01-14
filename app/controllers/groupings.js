import Controller from "@ember/controller";

export default Controller.extend({
  actions: {
    createGrouping() {
      let grouping = this.store.createRecord("grouping");
      this.transitionToRoute("groupings/show", grouping.id, {
        queryParams: { isNew: true }
      });
    }
  }
});
