import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  user: service(),

  queryParams: ["filter", "pop", "connected"],

  sortValue: "createdAt:ASC",

  showScheduleAccounts: computed("model.integration", function () {
    return [
      "facebook_ads",
      "freshbooks",
      "google_analytics",
      "instagram",
    ].includes(this.model.integration);
  }),

  sortedDataPulls: computed("model.dataPulls.isRunning", "sortValue", "user.filter", function () {
    if (this.model.dataPulls.value) {
      return this.model.dataPulls.value.sortBy(this.sortValue);
    } else {
      return [];
    }
  }),

  schedule: computed("model.schedule.{isRunning,value}", "user.filter", function () {
    return this.model.schedule.value
  })
});
