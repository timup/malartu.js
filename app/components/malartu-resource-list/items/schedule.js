import Component from "@ember/component";

export default Component.extend({
  tagName: "",

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  actions: {
    moveToSchedule(integration) {
      this.moveToSchedule("/schedules/"+integration);
    }
  },
});
