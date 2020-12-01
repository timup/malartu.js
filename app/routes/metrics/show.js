import Route from "@ember/routing/route";

export default class MetricsShowRoute extends Route {
  beforeModel() {
    this.store.unloadAll("datum");
  }

  // If you do not define a model hook for a route, it will default to using Ember Data
  // to look up the record, as shown below:
  // model(params) {
  // return this.store.findRecord('metric', params.metric_id);
  // }

  model(params) {
    // return this.store.findRecord("metric", params.metric_id, {
    //   include: "data",
    // });

    let metric = this.store.findRecord("metric", params.metric_id);
    let data = this.store.findAll("datum", {
      adapterOptions: { metric_id: params.metric_id },
    });

    return {
      metric: metric,
      data: data,
    };
  }

  resetController(controller, isExiting, transition) {
    if (isExiting) {
      // isExiting would be false if only the route's model was changing
      this.store.unloadAll("datum");
    }
  }
}
