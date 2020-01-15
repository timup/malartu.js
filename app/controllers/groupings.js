import Controller from "@ember/controller";

const emptyGroupingsImage = "/assets/images/empty-state/groupings.svg";

export default Controller.extend({

  emptyGroupingsImage,

  actions: {
    createGrouping() {
      let grouping = this.store.createRecord("grouping");
      this.transitionToRoute("groupings/show", grouping.id, {
        queryParams: { isNew: true }
      });
    }
  }
});
