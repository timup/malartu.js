import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { observer, computed, set } from "@ember/object";
import { task, timeout } from "ember-concurrency";

export default Component.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  url: service(),

  user: service(),

  bar: "schedule",

  loading: true,

  shareSearchLoading: false,

  autocompleteValue: null,

  clientChange: observer("user.filter", "filter", function() {
    this.set("filter", null);
    this.fetchSchedule();
  }),

  integrationName: computed("schedule.integration", function() {
    if (this.schedule) {
      var split = this.schedule.integration.split("_");
      split = split.map(function(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      });
      return split.join(" ");
    } else {
      return "";
    }
  }),

  shares: computed("schedule.integration", function() {
    if (this.schedule && this.schedule.integration) {
      return this.sharesTask.perform();
    } else {
      return {};
    }
  }),

  sharesTask: task(function*() {
    let ajax = yield this.get("ajax")
      .request("/i2/schedules/" + this.schedule.integration + "/shares")
      .then(
        r => {
          return r.shares;
        },
        e => {
          this.get("toast").toast({ response: e });
        }
      );
    return ajax;
  }),

  didInsertElement: function() {
    this.fetchSchedule();
  },

  excelSchedule: computed("schedule.integration", function() {
    return (
      this.schedule && ["club_ready_excel"].includes(this.schedule.integration)
    );
  }),

  accountsSchedule: computed("schedule.integration", function() {
    return (
      this.schedule &&
      ["facebook_ads", "freshbooks", "google_analytics", "instagram"].includes(
        this.schedule.integration
      )
    );
  }),

  fetchSchedule: function() {
    var params = "";
    if (this.connected) {
      params = "&connected=true";
    }
    this.get("ajax")
      .request(
        "/i2/schedules/" + this.get("integration") + this.filterParam() + params
      )
      .then(
        resp => {
          this.set("schedule", resp.schedule);
          this.set("loading", false);
        },
        () => {}
      );
  },

  actions: {
    activate() {
      window.location = this.schedule.authentication_url;
    },

    deactivate: function() {
      this.get("ajax")
        .delete("/i2/schedules/" + this.get("integration") + this.filterParam())
        .then(
          resp => {
            this.set("schedule", resp.schedule);
            this.fetchSchedule();
            this.set("showSharedFrom", false);
            this.set("deactivating", false);
          },
          () => {}
        );
    },

    goToTemplates: function() {
      this.router.transitionTo("templates", {
        queryParams: { query: this.schedule.name }
      });
    },

    filterCustomers(value) {
      this.set("selectedShare", null);
      this.searchTask.perform(value);
    },

    removeParam: function(key) {
      this.url.removeParam(key);
    },

    openBar: function(bar) {
      if (this.get("bar") == bar) {
        this.set("bar", null);
      } else {
        this.set("bar", bar);
      }
    },

    selectShare(ids) {
      let customerId = ids[0];
      if (customerId) {
        this.set("selectedShare", customerId);
      }
    },

    shareTo() {
      if (this.selectedShare) {
        this.get("ajax")
          .post("/i2/schedules/" + this.schedule.integration + "/shares", {
            customer_id: this.selectedShare
          })
          .then(
            r => {
              this.shares.value.pushObject(r.share);
            },
            e => {
              this.toast.toast({ response: e });
            }
          );
      }
    },

    toggleActivate() {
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

    toggleDeActivate() {
      this.set("deactivating", !this.deactivating);
    },
    
    toggleShares() {
      this.set("showShares", !this.showShares);
    },

    toggleSharedFrom() {
      this.set("showSharedFrom", !this.showSharedFrom);
    },

    deleteShare(id) {
      if (!confirm("Are you sure?")) {
        return true;
      } else {
        var share = this.shares.value.filter(function(s) {
          return s.id == id;
        })[0];
        this.get("ajax")
          .delete(
            "/i2/schedules/" + this.schedule.integration + "/shares/" + id
          )
          .then(
            () => {
              this.shares.value.removeObject(share);
            },
            e => {
              this.toast.toast({ response: e });
            }
          );
      }
    },

    updateShare(id, field, value) {
      var share = this.shares.value.filter(function(s) {
        return s.id == id;
      })[0];
      if (share) {
        var data = {};
        data[field] = value;
        this.get("ajax")
          .put("/i2/schedules/" + this.schedule.integration + "/shares/" + id, {
            share: data
          })
          .then(
            () => {
              set(share, field, value);
            },
            e => {
              this.toast.toast({ response: e });
            }
          );
      }
    },

    updateField: function(field) {
      var data = {};
      data[field] = this.get("schedule")[field];
      this.get("ajax")
        .put(
          "/i2/schedules/" + this.get("integration") + this.filterParam(),
          data
        )
        .then(
          response => {
            set(this.schedule, field, response.schedule[field]);
          },
          () => {}
        );
    },

    upgradeModal: function() {
      this.set("showUpgrade", !this.showUpgrade);
    },

    goTo: function() {
      if (this.user.customer.plan.client) {
        this.user.setAccountFilter(null);
        this.router.transitionTo("/dashboard?clientID=" + this.user.account.id);
      } else {
        this.router.transitionTo("settings");
      }
    },

    closeInfo() {
      this.set("getInfo", false);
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
            message: "Please enter your Shopify shop name"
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
            message: "Please enter your Mindbody username and password"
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
            message: "Please enter your ClubReady API Token and Store ID"
          });
        }
      }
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
              this.integration +
              this.filterParam(extras) +
              "&authenticate=true"
          )
          .then(
            resp => {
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

    toggle(field) {
      this.set(field, !this.get(field));
    }
  },

  filterParam: function(extras = "") {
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

  searchTask: task(function*(v) {
    this.set("shareSearchLoading", true);
    yield timeout(1200);
    this.searchHTTPTask.perform(v);
  }).restartable(),

  searchHTTPTask: task(function*(value) {
    yield this.get("ajax")
      .request(
        "/i2/schedules/" +
          this.schedule.integration +
          "/sharewith?email=" +
          value
      )
      .then(
        r => {
          this.set("shareWith", [
            {
              value: r.user.customer_id,
              label: r.user.email
            }
          ]);
          this.set("shareSearchLoading", false);
        },
        () => {
          this.set("shareWith", []);
          this.set("shareSearchLoading", false);
        }
      );
  }).keepLatest()
});
