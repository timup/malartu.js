import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { observer } from "@ember/object";
import { task } from "ember-concurrency";

export default Route.extend({
  user: service(),

  // eslint-disable-next-line ember/no-observers
  workspaceObserver: observer("user.filter", function() {
    this.store.unloadAll("client");
    this.store.unloadAll("customMetric");
    this.controller.set("customMetrics", null);
    this.refresh();
  }),

  model(params) {
    return {
      clients: this.get("clientsTask").perform(),
      consolidation: this.get("consolidationTask").perform(
        params.consolidation_id
      )
    };
  },

  deactivate() {
    this.store.unloadAll("customMetric");
    this.controller.set("customMetrics", null);
    this.controller.set("mode", "consolidate");
  },

  clientsTask: task(function*() {
    let clients = yield this.store.findAll("client", {
      adapterOptions: { filter: this.get("user.clientId") }
    });

    return clients;
  }).cancelOn("deactivate"),

  consolidationTask: task(function*(consolidation_id) {
    let consolidation = yield this.store.peekRecord(
      "consolidation",
      consolidation_id
    );

    if (!consolidation) {
      this.transitionTo("consolidations");
    } else {
      let customMetrics = yield this.get("customMetricsTask").perform(
        consolidation
      );

      consolidation.set("customMetrics", customMetrics);
      this.controller.set("customMetrics", customMetrics.toArray());

      return consolidation;
    }
  }).cancelOn("deactivate"),

  customMetricsTask: task(function*(consolidation) {
    let customMetrics = yield this.store.findAll("customMetric", {
      adapterOptions: {
        consolidation: consolidation.value,
        clientId: this.get("user.clientId")
      }
    });

    return customMetrics;
  }).cancelOn("deactivate")
});
