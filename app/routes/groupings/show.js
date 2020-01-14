import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend({
  user: service(),

  model(params) {
    return {
      grouping: this.get("groupingTask").perform(params.grouping_id)
    };
  },

  deactivate() {
    if (this.controller.model.grouping) {
      this.controller.model.grouping.value.rollbackAttributes();
    }
    this.store.unloadAll("customMetric");
  },

  setupController(controller, model) {
    this._super(controller, model)
    if (controller.isNew) {
      controller.set("showNewDetailsModal", true)
    }
  },

  groupingTask: task(function*(grouping_id) {
    let grouping = yield this.store.peekRecord("grouping", grouping_id);

    if (!grouping) {
      this.transitionTo("groupings");
    } else {
      let customMetrics = yield this.get("customMetricsTask").perform(grouping);
      grouping.set("customMetrics", customMetrics);

      return grouping;
    }
  }).cancelOn("deactivate"),

  customMetricsTask: task(function*(grouping) {
    let customMetrics = yield this.store.findAll("customMetric", {
      adapterOptions: { grouping: grouping.name }
    });

    return customMetrics;
  }).cancelOn("deactivate")
});
