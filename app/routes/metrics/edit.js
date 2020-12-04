import Route from "@ember/routing/route";
import RSVP from "rsvp";

export default class MetricsShowRoute extends Route {
  queryParams = {
    metricIds: {
      refreshModel: true,
    },
  };

  model(params) {
    if (!params.metricIds) {
      this.transitionTo("metrics");
    }

    let metrics = this.store.query("metric", { metric_ids: params.metricIds });
    let data = this.store.query("datum", { metric_ids: params.metricIds });

    return RSVP.hash({
      metrics: metrics,
      data: data,
    });
  }

  afterModel(model) {
    if (model.metrics.get("length") == 0) {
      this.transitionTo("metrics");
    }
  }

  resetController(controller, isExiting, transition) {
    if (isExiting && transition.targetName !== "error") {
      let today = new Date();
      controller.set("loading", false);
      controller.set("selected", today);
      controller.set("month", today.getUTCMonth());
      controller.set("year", today.getUTCFullYear());
    }
  }
}
