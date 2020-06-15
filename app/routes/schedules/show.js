import Route from "@ember/routing/route";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task, timeout } from "ember-concurrency";
// eslint-disable-next-line ember/no-observers
import { observer } from "@ember/object";

export default Route.extend(NotLoggedIn, {
  user: service(),

  model: function (params) {
    return {
      integration: params.integration,
      schedule: this.scheduleTask.perform(params.integration),
      accounts: this.accountsTask.perform(params.integration),
      dataPulls: this.dataPullsTask.perform(params.integration),
    };
  },

  // eslint-disable-next-line ember/no-observers
  userFilterObs: observer("user.filter", function () {
    this.store.unloadAll("schedule");
    this.store.unloadAll("account");
    this.store.unloadAll("dataPulls");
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

    yield timeout(3000);

    if (switchable) {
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

    return schedule;
  }).cancelOn("deactivate"),

  dataPullsTask: task(function* (integration) {
    let dataPulls = [];

    yield timeout(3000);

    dataPulls = yield this.store.findAll("dataPull", {
      adapterOptions: {
        integration: integration,
      },
    });

    return dataPulls;
  }).cancelOn("deactivate"),
});
