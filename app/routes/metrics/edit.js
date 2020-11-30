import Route from "@ember/routing/route";

export default class MetricsShowRoute extends Route {

  model(params) {
    console.log(params);
    return this.store.query("metric", { metric_ids: [1, 2, 3, 4, 33] });
  }
}
