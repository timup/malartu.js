import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed, observer } from "@ember/object";
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  dashboards: service(),

  router: service(),

  toast: service(),

  url: service(),

  user: service(),

  limited: false,

  queryParams: ["clientID", "pop"],

  integrationLimited: observer("user.account.id", "user.filter", function () {
    this.get("ajax")
      .request("/i2/schedules")
      .then(
        (resp) => {
          this.set("limited", resp.limited);
        },
        () => {
          this.set("limited", false);
        }
      );
  }),

  filteredDashboards: computed(
    "dashboards.dashboards.@each",
    "searchValue",
    function () {
      let self = this;
      let dashboards = self.dashboards.shared;
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return dashboards.filter(function (dashboard) {
          return dashboard.name.toLowerCase().includes(query);
        });
      }
      return dashboards;
    }
  ),

  connectedSchedules: computed("user.account.id", function () {
    return this.connectedSchedulesTask.perform();
  }),

  connectedSchedulesTask: task(function* () {
    return yield this.get("ajax")
      .request("/i2/schedules")
      .then(
        (response) => {
          return response.schedules;
        },
        () => {
          return [];
        }
      );
  }),

  pendingScheduleInvites: computed("user.account.id", function () {
    return this.pendingScheduleInvitesTask.perform("");
  }),

  // waitingOnScheduleInvites: computed("user.account.id", function() {
  //   return this.pendingScheduleInvitesTask.perform("invited_by=me");
  // }),

  pendingScheduleInvitesTask: task(function* (extra) {
    return yield this.get("ajax")
      .request("/i2/invite/pending?filter=Schedule&" + extra)
      .then(
        (r) => {
          return r.invites;
        },
        (e) => {
          return [];
        }
      );
  }),

  waitingScheduleShares: computed("user.account.id", function () {
    if (
      this.user.account &&
      this.user.account.plan &&
      this.user.account.plan.client
    ) {
      return this.scheduleSharesTask.perform();
    } else {
      return { value: [] };
    }
  }),

  clients: computed("user.account.id", function () {
    return this.clientsTask.perform();
  }),

  clientsTask: task(function* () {
    return yield this.get("ajax")
      .request("/i2/clients")
      .then(
        (response) => {
          return response.clients;
        },
        () => {
          return [];
        }
      );
  }),

  plans: computed("user.account.id", function () {
    return this.plansTask.perform();
  }),

  plansTask: task(function* () {
    return yield this.get("ajax")
      .request("/i2/client/plans")
      .then(
        (response) => {
          return response.plans;
        },
        () => {
          return [];
        }
      );
  }),

  scheduleSharesTask: task(function* () {
    let shares = yield this.get("ajax")
      .request("/i2/shares")
      .then(
        (r) => {
          return r.shares;
        },
        (e) => {
          return [];
        }
      );
    return shares;
  }),

  actions: {
    assignShare(share) {
      this.set("assigningShare", share);
    },

    assignShareTo(confirmed, clientId) {
      this.set("assigningShareTo", clientId);
      if (confirmed) {
        var url =
          "/i2/schedules/" +
          this.assigningShare.schedule.integration +
          "/shares/" +
          this.assigningShare.id;
        this.get("ajax")
          .put(url, { share: { client_id: this.assigningShareTo } })
          .then(
            (r) => {
              this.waitingScheduleShares.value.removeObject(
                this.assigningShare
              );
              this.toast.toast({ message: "Success" });
              this.set("addingClient", false);
              this.set("assigningShare", null);
              this.set("assigningShareTo", null);
            },
            (e) => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    },

    addClientAndAttach(client) {
      this.send("assignShareTo", true, client.id);
    },

    goTo(path) {
      this.router.transitionTo(path);
    },

    goToUpgrade() {
      if (this.user.customer.plan.client) {
        this.set("clientID", this.user.account.id);
        this.user.setAccountFilter(null);
        this.router.transitionTo("/dashboard?clientID=" + this.user.account.id);
      } else {
        this.router.transitionTo("settings");
      }
    },

    goToIntegration(invite) {
      var permission = invite.permission_objects.filter(function (p) {
        return p.type == "Schedule";
      })[0];
      if (permission) {
        this.router.transitionTo("/schedules/" + permission.view);
      }
    },

    removePop: function () {
      this.url.removeParam("pop");
    },

    setParam: function (value) {
      this.url.setParam("pop", value);
    },

    toggleAddClient(share) {
      this.send("assignShare", share);
      this.set("addingClient", !this.addingClient);
    },

    filterDashboards(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    },
  },
});
