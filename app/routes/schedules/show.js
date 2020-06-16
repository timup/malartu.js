import Route from "@ember/routing/route";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";
// eslint-disable-next-line ember/no-observers
import { observer } from "@ember/object";

export default Route.extend(NotLoggedIn, {
  ajax: service(),

  toast: service(),

  user: service(),

  model: function (params) {
    return {
      integration: params.integration,
      schedule: this.scheduleTask.perform(params.integration),
      dataPulls: this.dataPullsTask.perform(params.integration),
    };
  },

  // eslint-disable-next-line ember/no-observers
  userFilterObs: observer("user.filter", function () {
    this.store.unloadAll("schedule");
    this.store.unloadAll("account");
    this.store.unloadAll("dataPull");
    this.refresh();
  }),

  accountsTask: task(function* (integration) {
    let switchable = [
      "facebook_ads",
      "freshbooks",
      "google_analytics",
      "instagram",
    ].includes(integration);

    let accounts = [];

    if (switchable) {
      accounts = yield this.store.findAll("scheduleAccount", {
        adapterOptions: {
          integration: integration,
        },
      });
    }

    // return accounts;

    return [
      {
        id: "98001164",
        name: "UA-59830618-1 - All Web Site Data (98001164)",
        webPropertyId: "UA-59830618-1",
      },
      {
        id: "86772002",
        name: "UA-48422017-4 - All Web Site Data (86772002)",
        webPropertyId: "UA-48422017-4",
      },
    ];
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
    }

    return schedule;
  }).cancelOn("deactivate"),

  dataPullsTask: task(function* (integration) {
    let dataPulls = [];

    dataPulls = yield this.store.findAll("dataPull", {
      adapterOptions: {
        integration: integration,
      },
    });

    return dataPulls;
  }).cancelOn("deactivate"),

  actions: {
    requestRepull(manualRepullCount, manualRepullTimeframe, schedule) {
      let data, message;

      data = { days: manualRepullCount, timeframe: manualRepullTimeframe };
      message = `${manualRepullCount} ${manualRepullTimeframe}s`;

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
  },

  deactivate() {
    this.store.unloadAll("schedule");
    this.store.unloadAll("account");
    this.store.unloadAll("dataPull");
    this.controller.set("manualRepullCount", 0);
  },
});
