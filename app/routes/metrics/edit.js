import Route from "@ember/routing/route";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";

export default class MetricsShowRoute extends Route {
  queryParams = {
    metricIds: {
      refreshModel: true,
    },
  };

  @service user

  model(params) {
    let metrics = this.store.query("metric", { metric_ids: params.metricIds });
    let data = this.store.query("datum", { metric_ids: params.metricIds });

    return {
      metrics: metrics,
      data: data,
    };
  }

  @computed("user.filter")
  get workspaceObserver() {
    this.transitionTo("metrics")
  }
}
