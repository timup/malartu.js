import Route from "@ember/routing/route";
// import { action, computed } from "@ember/object";
// import { inject as service } from "@ember/service";

export default class MetricsShowRoute extends Route {
  queryParams = {
    metricIds: {
      refreshModel: true,
    },
  };

  // @service user;

  model(params) {
    let metrics = this.store.query("metric", { metric_ids: params.metricIds });
    let data = this.store.query("datum", { metric_ids: params.metricIds });

    return {
      metrics: metrics,
      data: data,
    };
  }

  // @computed("user.filter")
  // get workspaceObserver() {
  //   this.transitionTo("metrics")
  // }

  // @action
  // willTransition(transition) {
  //   if (this.controller.userHasEnteredData &&
  //       !confirm('Are you sure you want to abandon progress?')) {
  //     transition.abort();
  //   } else {
  //     // Bubble the `willTransition` action so that
  //     // parent routes can decide whether or not to abort.
  //     return true;
  //   }
  // }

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
