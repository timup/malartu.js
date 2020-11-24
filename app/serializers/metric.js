import ApplicationSerializer from "./application";

export default class MetricSerializer extends ApplicationSerializer {
  normalizeResponse(store, primaryModelClass, payload) {
    payload.metrics = payload.user_defined_metrics;
    delete payload.user_defined_metrics;
    return super.normalizeResponse(...arguments);
  }
}
