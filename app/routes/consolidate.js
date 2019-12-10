import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend({
  ajax: service(),

  user: service(),

  model() {
    return {
      clients: this.get("clientsTask").perform(),
      consolidations: this.get("consolidationsTask").perform()
    };
  },

  clientsTask: task(function*() {
    let clients = yield this.store.findAll("client");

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
