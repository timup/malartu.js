import ApplicationSerializer from "./application";

export default class MetricSerializer extends ApplicationSerializer {
  modelNameFromPayloadKey() {
    return "metric";
  }

  payloadKeyFromModelName(modelName) {
    return `user_defined_${modelName}`;
  }
}
