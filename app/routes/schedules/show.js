import Route from "@ember/routing/route";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task, timeout } from "ember-concurrency";
// eslint-disable-next-line ember/no-observers
import { observer } from "@ember/object";

import ENV from "../../config/environment";

export default Route.extend(NotLoggedIn, {
  ajax: service(),

  toast: service(),

  user: service(),

  model: function (params) {
    return {
      integration: params.integration,
      schedule: this.scheduleTask.perform(params.integration),
      dataPulls: this.dataPullsTask.perform(params.integration),
      polling: this.pollForDataPulls.perform(params.integration),
    };
  },

  // eslint-disable-next-line ember/no-observers
  userFilterObs: observer("user.filter", function () {
    this.store.unloadAll("schedule");
    this.store.unloadAll("schedule-account");
    this.store.unloadAll("dataPull");
    this.refresh();
  }),

  accountsTask: task(function* (integration) {
    let supportsAccounts = this.integrationSupportsAccounts(integration)

    let accounts = [];

    if (supportsAccounts) {
      accounts = yield this.store.findAll("scheduleAccount", {
        adapterOptions: {
          integration: integration,
        },
      });
    }

    return accounts;
  }).cancelOn("deactivate"),

  scheduleTask: task(function* (integration) {
    let schedule = yield this.store.findRecord("schedule", integration, {
      adapterOptions: {
        integration: integration,
      },
    });

    if (schedule.active) {
      let accounts = yield this.accountsTask.perform(schedule.integration);

      this.controller.set("accounts", accounts);

      if (schedule.extras.account) {
        this.controller.set("selectedAccount", schedule.extras.account);
      }

      if (this.integrationSupportsAccounts(schedule.integration) && !schedule.extras.account) {
        let accounts = this.accountsTask.lastComplete.value;
        let firstAccount = accounts.firstObject
        if (firstAccount) {
          this.controller.updateScheduleAccount(firstAccount)
        }

        if (accounts.length) {
          this.controller.set("showAccountSelectBanner", true);
        } 
      }
    }

    return schedule;
  }).cancelOn("deactivate"),

  dataPullsTask: task(function* (integration) {
    let dataPulls = [];
    this.store.unloadAll("dataPull");

    dataPulls = yield this.store.findAll("dataPull", {
      adapterOptions: {
        integration: integration,
      },
    });

    this.controller.set("dataPulls", dataPulls);

    return dataPulls;
  }).cancelOn("deactivate"),

  pollForDataPulls: task(function* (integration) {
    while (true && !(ENV.environment == "development")) {
      yield timeout(5000);

      let store = this.store;
      let existingDataPullIds = store.peekAll("dataPull").map((dataPull) => {
        return dataPull.id;
      });

      yield this.get("ajax")
        .request("/i2/schedule_pulls/" + integration + "?" + this.user.filter)
        .then(
          (response) => {
            let currentDataPullIds = response.dataPulls.map((dataPull) => {
              return dataPull.id;
            });

            existingDataPullIds.forEach((existingId) => {
              if (!currentDataPullIds.includes(parseInt(existingId))) {
                store.unloadRecord(store.peekRecord("dataPull", existingId));
              }
            });

            store.pushPayload(response);
          },
          () => {}
        );
    }
  }).cancelOn("deactivate"),

  actions: {
    requestRepull(
      manualRepullCount,
      manualRepullTimeframe,
      schedule,
      manualRepullTo,
      manualRepullFrom
    ) {
      let data, message;

      if (manualRepullTo && manualRepullFrom) {
        data = {
          from: manualRepullFrom,
          to: manualRepullTo,
          timeframe: manualRepullTimeframe,
        };
        message = `${manualRepullFrom} to ${manualRepullTo}`;
      } else {
        data = { days: manualRepullCount, timeframe: manualRepullTimeframe };
        message = `${manualRepullCount} ${manualRepullTimeframe}s`;
      }

      this.ajax.post("/i2/schedule_pulls/" + schedule.integration, data).then(
        () => {
          this.get("toast").toast({ message: "Repulling " + message });
          this.controller.set("manualRepullLoading", false);
          this.controller.send("closeModal");
        },
        (error) => {
          this.get("toast").toast({ response: error });
        }
      );
    },

    removeIntegration(schedule, filter) {
      this.get("ajax")
        .delete("/i2/schedules/" + schedule.integration + filter)
        .then(
          (resp) => {
            this.controller.set("schedule", resp.schedule);
          },
          () => {}
        );
    },
  },

  deactivate() {
    this.store.unloadAll("schedule");
    this.store.unloadAll("schedule-account");
    this.store.unloadAll("dataPull");
    this.controller.set("manualRepullCount", 0);
    this.controller.set("loadingActivation", false);
  },

  integrationSupportsAccounts(integration) {
    return [
      "facebook_ads",
      "freshbooks",
      "google_analytics",
      "instagram",
    ].includes(integration);
  },
});
