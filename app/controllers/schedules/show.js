import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  user: service(),

  queryParams: ["filter", "pop", "connected"],

  sortValue: "newest",

  accountOptions: computed("accounts", function () {
    if (this.accounts) {
      return this.accounts.map((account) => {
        return { label: account.name, value: account.value };
      });
    }

    return [];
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

  manualRepullCount: 0,

  manualRepullLoading: false,

  manualRepullTimeframe: "day",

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
          sortedDataPulls = this.model.dataPulls.value.sortBy("date").reverse();
        } else {
          sortedDataPulls = this.model.dataPulls.value.sortBy("date");
        }
      }

      return sortedDataPulls;
    }
  ),

  schedule: computed(
    "model.schedule.{isRunning,value,value.active}",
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

    manualRepull() {
      this.send(
        "requestRepull",
        this.manualRepullCount,
        this.manualRepullTimeframe,
        this.schedule
      );
      this.set("manualRepullLoading", true);
    },
  },
});
