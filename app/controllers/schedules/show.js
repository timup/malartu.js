import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  user: service(),

  queryParams: ["filter", "pop", "connected"],

  sortValue: "newest",

  accountOptions: computed("model.accounts.{isRunning,value}", function () {
    return [{ label: "account 1", value: "account 1" }];
  }),

  // secondaryActions: computed("schedule.active", "user.filter", function () {
  //   if (this.schedule && this.schedule.active) {
  //     return [
  //       {
  //         icon: "note_minor",
  //         text: "Previous Uploads",
  //         onAction: this.showDataPullSchedule(),
  //         disabled: true,
  //       },
  //     ];
  //   } else {
  //     return [];
  //   }
  // }),

  showDataPullScheduleModal: false,

  showManualRepullModal: false,

  showScheduleAccounts: computed("model.integration", function () {
    return [
      "facebook_ads",
      "freshbooks",
      "google_analytics",
      "instagram",
    ].includes(this.model.integration);
  }),

  sortedDataPulls: computed(
    "model.dataPulls.isRunning",
    "sortValue",
    "user.filter",
    function () {
      let sortedDataPulls = [];
      if (this.model.dataPulls.value) {
        if (this.sortValue == "newest") {
          sortedDataPulls = this.model.dataPulls.value.sortBy("date");
        } else {
          sortedDataPulls = this.model.dataPulls.value.sortBy("date").reverse();
        }
      }

      return sortedDataPulls;
    }
  ),

  schedule: computed(
    "model.schedule.{isRunning,value}",
    "user.filter",
    function () {
      if (this.model.schedule.value) {
        return this.model.schedule.value;
      } else {
        return { active: true };
      }
    }
  ),

  actions: {
    closeModal() {
      this.set("showDataPullScheduleModal", false);
      this.set("showManualRepullModal", false);
    },

    showDataPullSchedule() {
      this.set("showDataPullScheduleModal", true);
    },

    showManualRepull() {
      this.set("showManualRepullModal", true);
    },
  },
});
