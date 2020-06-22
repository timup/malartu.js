import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

import moment from "moment";

export default Controller.extend({
  ajax: service(),

  user: service(),

  queryParams: ["filter", "pop", "connected"],

  sortValue: "newest",

  accountOptions: computed("accounts", function () {
    if (this.accounts) {
      return this.accounts.map((account) => {
        return { label: account.name, value: account.id };
      });
    }

    return [];
  }),

  manualRepullCount: 0,

  manualRepullFrom: null,

  manualRepullLoading: false,

  manualRepullTimeframe: "day",

  manualRepullTo: null,

  month: 1,

  showDataPullScheduleModal: false,

  showManualRepullModal: false,

  selectedAccount: null,

  selectedManualPullDates: null,

  today: null,

  year: 2020,

  isDailySchedule: computed("timeframes", function () {
    return this.timeframes.includes("daily");
  }),

  isMonthlySchedule: computed("timeframes", function () {
    return this.timeframes.includes("monthly");
  }),

  manualPullTimeframeOptions: computed(
    "isDailySchedule",
    "isMonthlySchedule",
    function () {
      let options = [];

      if (this.isDailySchedule) {
        options.push({ label: "Days", value: "day" });
      }

      if (this.isMonthlySchedule) {
        options.push({ label: "Months", value: "month" });
      }

      console.log(options);

      return options;
    }
  ),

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
    "dataPulls.length",
    "sortValue",
    "user.filter",
    function () {
      let sortedDataPulls = [];
      if (this.dataPulls) {
        if (this.sortValue == "newest") {
          sortedDataPulls = this.dataPulls.sortBy("date").reverse();
        } else {
          sortedDataPulls = this.dataPulls.sortBy("date");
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

  timeframes: computed(
    "model.schedule.{isRunning,value,value.timeframes}",
    "schedule",
    function () {
      return this.schedule.timeframes;
    }
  ),

  init() {
    this._super(...arguments);
    let now = new Date();
    this.setProperties({
      today: now,
      month: now.getMonth(),
      year: now.getFullYear(),
    });
  },

  actions: {
    activateIntegration() {
      if (!this.activating) {
        if (this.schedule.integration == "shopify") {
          this.set("getInfo", true);
        } else if (this.schedule.integration == "mindbody") {
          this.set("getMindbodyCredentials", true);
        } else if (this.schedule.integration == "club_ready") {
          this.set("getClubReadyCredentials", true);
        } else {
          this.set("activating", !this.activating);
        }
      } else {
        this.set("activating", !this.activating);
      }
    },

    // Used to verify the Information (if applicable) needed before Authentication
    checkInfo() {
      var extras;
      if (this.schedule.integration == "shopify") {
        var shop = document.getElementById("shopifyShopName");
        if (shop && shop.value && shop.value.length > 0) {
          this.set("activating", "shop::" + shop.value);
          this.set("getInfo", false);
        } else {
          this.get("toast").toast({
            message: "Please enter your Shopify shop name",
          });
        }
      } else if (this.schedule.integration == "mindbody") {
        var username = document.getElementById("username");
        var password = document.getElementById("password");
        var siteid = document.getElementById("siteid");
        if (
          username &&
          username.value &&
          username.value.length > 0 &&
          password &&
          password.value &&
          password.value.length > 0 &&
          siteid &&
          siteid.value &&
          siteid.value.length > 0
        ) {
          extras =
            "username::" +
            username.value +
            ",password::" +
            btoa(password.value) +
            ",siteid::" +
            siteid.value;
          this.set("activating", extras);
          this.set("getMindbodyCredentials", false);
        } else {
          this.get("toast").toast({
            message: "Please enter your MINDBODY username and password",
          });
        }
      } else if (this.schedule.integration == "club_ready") {
        var token = document.getElementById("token");
        var storeid = document.getElementById("storeid");
        if (
          token &&
          token.value &&
          token.value.length > 0 &&
          storeid &&
          storeid.value &&
          storeid.value.length > 0
        ) {
          extras = "token::" + token.value + ",store_id::" + storeid.value;
          this.set("activating", extras);
          this.set("getClubReadyCredentials", false);
        } else {
          this.get("toast").toast({
            message: "Please enter your ClubReady API Token and Store ID",
          });
        }
      }
    },

    closeInfo() {
      this.set("getInfo", false);
    },

    closeModal() {
      this.set("showDataPullScheduleModal", false);
      this.set("showManualRepullModal", false);
    },

    // Display a modal (if applicable) for information needed before Authentication
    //   or reloads the schedule when authentication_url is not present ie on disconnect
    getAuthInfoOrReload() {
      if (this.activating) {
        var extras = this.activating;
        if (extras == true) {
          extras = "";
        }
        // reload when authentication_url is missing
        this.set("loadingActivation", true);
        this.get("ajax")
          .request(
            "/i2/schedules/" +
              this.model.integration +
              this.filterParam(extras) +
              "&authenticate=true"
          )
          .then(
            (resp) => {
              window.location = resp.schedule.authentication_url;
            },
            () => {
              this.set("loadingActivation", false);
            }
          );
      } else {
        this.send("toggleActivate");
      }
    },

    handleManualPullDatesChange(month, year) {
      this.setProperties({ month: month, year: year });
    },

    handleManualPullDatesSelect(selected) {
      this.set("manualRepullCount", 0);
      this.set("selectedManualPullDates", selected);
      if (selected) {

        this.setProperties({
          manualRepullFrom: moment(selected.start).format("YYYY-MM-DD"),
          manualRepullTo: moment(selected.end).format("YYYY-MM-DD"),
        });
      }
    },

    handleManualRepullCountChange(count) {
      this.set("selectedManualPullDates", null);
      this.set("manualRepullFrom", null);
      this.set("manualRepullTo", null);
      this.set("manualRepullCount", count);
    },

    handleRepullDate(value, timeframe) {
      this.set("manualRepullTimeframe", timeframe);
      this.set("manualRepullTo", value);
      this.set("manualRepullFrom", value);
      this.send("manualRepull");
    },

    manualRepull() {
      this.send(
        "requestRepull",
        this.manualRepullCount,
        this.manualRepullTimeframe,
        this.schedule,
        this.manualRepullTo,
        this.manualRepullFrom
      );
      this.set("manualRepullLoading", true);
      this.set("manualRepullCount", 0);
      this.set("selectedManualPullDates", null);
      this.set("manualRepullFrom", null);
      this.set("manualRepullTo", null);
    },

    setScheduleAccount(accountId) {
      let account = this.store.peekRecord("scheduleAccount", accountId);
      this.updateScheduleAccount(account);
    },

    showDataPullSchedule() {
      this.set("showDataPullScheduleModal", true);
    },

    showManualRepull() {
      this.set("showManualRepullModal", true);
    },
  },

  filterParam(extras = "") {
    var filter = "?";
    if (this.get("filter") && this.get("filter").length > 0) {
      filter = filter + this.get("filter");
    }
    if (this.get("pop") && this.get("pop").length > 0) {
      filter = filter + "&pop=" + this.get("pop");
    }
    if (extras) {
      filter += "&extras=" + extras;
    }

    return filter;
  },

  updateScheduleAccount(account) {
    let data = {
      extras: {
        account: {
          id: account.id,
          name: account.name,
          account_id: account.accountId,
          web_property_id: account.webPropertyId,
        },
      },
    };

    this.get("ajax")
      .put("/i2/schedules/" + this.model.integration + this.filterParam(), data)
      .then(
        (response) => {
          this.set("selectedAccount", response.schedule.extras.account);
        },
        () => {}
      );
  },

  updateSchedule(field) {
    var data = {};
    data[field] = this.schedule[field];
    this.get("ajax")
      .put("/i2/schedules/" + this.model.integration + this.filterParam(), data)
      .then(
        (response) => {
          this.set(this.schedule, field, response.schedule[field]);
          console.log(this.schedule);
        },
        () => {}
      );
  },
});
