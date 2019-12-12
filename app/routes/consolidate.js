import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

import { observer } from "@ember/object";

export default Route.extend({
  ajax: service(),

  user: service(),

  model() {
    return {
      clients: this.get("clientsTask").perform(),
      consolidations: this.get("consolidationsTask").perform()
    };
  },

  userFilterObs: observer("user.filter", function() {
    console.log("filter: ", this.get("user.filter"))
    this.store.unloadAll('client');
    this.refresh()
  }),

  clientsTask: task(function*() {
    let clients = yield this.store.findAll("client", {
      adapterOptions: { filter: this.get("user.clientId") }
    });

    return clients;
  }).cancelOn("deactivate"),

  consolidationsTask: task(function*() {
    let consolidations = yield [
      { name: "Profit And Loss", value: "ProfitAndLoss" },
      { name: "Balance Sheet", value: "BalanceSheet" }
    ];

    yield this.get("customMetricsTask").perform(consolidations);

    return consolidations;
  }).cancelOn("deactivate"),

  customMetricsTask: task(function*(consolidations) {
    for (let index = 0; index < consolidations.length; index++) {
      const consolidation = consolidations[index];

      consolidation.customMetrics = yield this.store.findAll("customMetric", {
        adapterOptions: { consolidation: consolidation.value }
      });
    }
  }).cancelOn("deactivate")
});
