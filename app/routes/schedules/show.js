import Route from "@ember/routing/route";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend(NotLoggedIn, {
  user: service(),

  model: function (params) {
    return {
      integration: params.integration,
      schedule: this.scheduleTask.perform(params.integration),
      accounts: this.accountsTask.perform(params.integration),
      
      
    };
  },

  accountsTask: task(function* (integration) {

    let accounts = yield this.store.findAll("scheduleAccount", {
      adapterOptions: {
        integration: integration,
      },
    });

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
});
