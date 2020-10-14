import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { later } from "@ember/runloop";

import moment from "moment";

export default Controller.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  url: service(),

  user: service(),

  queryParams: ["filter", "pop", "connected"],

  sortValue: "newest",

  acceptedFileTypes:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

  getFreshbooksCredentials: false,

  getMindbodyCredentials: false,

  manualRepullCount: 0,

  manualRepullFrom: null,

  manualRepullLoading: false,

  manualRepullTimeframe: "day",

  manualRepullTo: null,

  repullYear: 2020,

  repullMonth: 1,

  showAccountSelectBanner: false,

  showDataPullScheduleModal: false,

  showDeactivationModal: false,

  showManualRepullModal: false,

  showUploader: false,

  selectedAccount: null,

  selectedManualPullDates: null,

  today: null,

  uploadDate: null,

  uploadMonth: 1,

  uploadStatus: null,

  uploadTimeframe: "day",

  uploadYear: 2020,

  acceptedReports: computed("model.integration", function () {
    switch (this.model.integration) {
      case "club_ready_excel":
        return "Frozen Members, Lost Members, MemberList, New Members, Referrals, and Settlement Summary";
    }
    return "";
  }),

  accountsSchedule: computed("schedule.integration", function () {
    return (
      this.schedule &&
      ["facebook_ads", "freshbooks", "google_analytics", "instagram"].includes(
        this.schedule.integration
      )
    );
  }),

  accountOptions: computed("accounts", function () {
    if (this.accounts) {
      return this.accounts.map((account) => {
        return { label: account.name, value: account.id };
      });
    }

    return [];
  }),

  authenticationExpired: computed("schedule.active", function () {
    let now = new Date();
    let expiresAt = Date.parse(this.schedule.expires_at);
    let expired = expiresAt < now;

    return !this.schedule.active && this.schedule.token && expired;
  }),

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

  selectedUploadDate: null,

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

  uploadable: computed("model.integration", function () {
    return (
      this.schedule && ["club_ready_excel"].includes(this.model.integration)
    );
  }),

  uploadParams: computed("timeframe", "date", function () {
    if (this.timeframe && this.date) {
      return this.dateDisplay.dateFor(this.date, {
        display_increment: this.timeframe,
      });
    } else {
      return "";
    }
  }),

  init() {
    this._super(...arguments);
    let now = new Date();
    this.setProperties({
      today: now,
      repullMonth: now.getMonth(),
      repullYear: now.getFullYear(),
      uploadDate: moment(now).format("YYYY-MM-DD"),
      uploadMonth: now.getMonth(),
      uploadYear: now.getFullYear(),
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
          // } else if (this.schedule.integration == "freshbooks") {
          // this.set("getFreshbooksCredentials", true);
        } else {
          this.set("activating", !this.activating);
          this.send("getAuthInfoOrReload");
        }
      } else {
        this.set("activating", !this.activating);
        this.send("getAuthInfoOrReload");
      }

      // this.send("getAuthInfoOrReload");
    },

    // Used to verify the Information (if applicable) needed before Authentication
    checkInfo() {
      let extras;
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
            message: "Please enter your Mindbody username and password",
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
      } else if (this.schedule.integration == "freshbooks") {
        alert("stuff!");
        this.set("getFreshbooksCredentials", false);
      }

      this.send("getAuthInfoOrReload");
    },

    closeInfo() {
      this.set("getInfo", false);
      this.set("getFreshbooksCredentials", false);
    },

    closeModal() {
      this.set("showDataPullScheduleModal", false);
      this.set("showManualRepullModal", false);
    },

    deactivateIntegration() {
      this.set("schedule.active", false);
      this.set("showDeactivationModal", false);

      this.send("removeIntegration", this.schedule, this.filterParam());
    },

    // Display a modal (if applicable) for information needed before Authentication
    //   or reloads the schedule when authentication_url is not present ie on disconnect
    getAuthInfoOrReload() {
      console.log("getting auth info or reloading")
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

    goToTemplates: function () {
      this.router.transitionTo("templates", {
        queryParams: { query: this.schedule.name },
      });
    },

    handleFileDrop(files, acceptedFiles, rejectedFiles) {
      this.set("rejectedFiles", rejectedFiles);
      this.set("showErrors", rejectedFiles.length > 0);
      if (acceptedFiles.length) {
        this.set("uploadStatus", "uploading");
        let formData = new FormData();
        for (var i = 0; i < acceptedFiles.length; i++) {
          let file = acceptedFiles[i];
          if (file.size < 50000000) {
            formData.append("file[" + i + "]", file);
          } else {
            this.set("showWarnings", true);
            let message = "File is too large.";
            if (file.name.includes(".xlsx")) {
              message += " Try converting your Excel file to a CSV.";
            }
            this.set("warningMessage", message);
          }
        }
        formData.append("date", this.uploadDate);
        formData.append("timeframe", this.uploadTimeframe);
        this.uploadFile(formData);
      }
    },

    handleManualPullDatesChange(month, year) {
      this.setProperties({ repullMonth: month, repullYear: year });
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

    handleUploadDatePickerChange(month, year) {
      this.setProperties({ uploadMonth: month, uploadYear: year });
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

    removeParam: function (key) {
      this.url.removeParam(key);
    },

    selectUploadDate(selectedDate) {
      this.set("selectedUploadDate", selectedDate);
      this.set("uploadDate", moment(selectedDate.start).format("YYYY-MM-DD"));
    },

    selectUploadTimeframe(timeframe) {
      this.set("uploadTimeframe", timeframe);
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

    timeframeUpdate() {
      alert("timeframe update!");
    },

    updateScheduleAction(field) {
      this.updateSchedule(field);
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
          this.set("schedule.extras", response.schedule.extras);
        },
        () => {}
      );
  },

  updateSchedule(field) {
    let data = {};
    data[field] = this.schedule[field];

    if (field === "pull_schedule" || field === "pull_time") {
      this.ajax
        .post(
          "/i2/pull_schedule/" + this.model.integration + this.filterParam(),
          data
        )
        .then(
          (response) => {
            this.set(this.schedule, field, response.schedule[field]);
            console.log(this.schedule);
          },
          () => {}
        );
    } else {
      this.ajax
        .put(
          "/i2/schedules/" + this.model.integration + this.filterParam(),
          data
        )
        .then(
          (response) => {
            this.set(this.schedule, field, response.schedule[field]);
            console.log(this.schedule);
          },
          () => {}
        );
    }
  },

  uploadFile(formData) {
    let integration = this.model.integration;
    let controller = this;
    this.set("uploadStatus", "uploading");
    this.ajax
      .file("/i2/schedules/" + integration + "/uploads", formData)
      .then(function () {
        controller.toast.toast({ message: "Uploaded!" });
        controller.set("uploadStatus", "complete");
        later(function () {
          controller.toast.toast({
            message: "Your data is being imported into malartu metrics",
          });
        }, 5000);
      })
      .catch(function (error) {
        controller.toast.toast({ response: error });
        controller.set("status", "error");
      });
  },
});
