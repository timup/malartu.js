import ApplicationSerializer from "./application";

export default class MetricSerializer extends ApplicationSerializer {
  normalizeResponse(store, primaryModelClass, payload) {
    payload.metrics = [];

    if (payload.user_defined_metrics) {
      payload.metrics = payload.user_defined_metrics;
      delete payload.user_defined_metrics;
    } else if (payload.user_defined_metric) {
      payload.metrics = payload.user_defined_metric;
      delete payload.user_defined_metrics;
    }
    
    return super.normalizeResponse(...arguments);
  }
}
