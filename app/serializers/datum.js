import ApplicationSerializer from "./application";

export default class DatumSerializer extends ApplicationSerializer {
  payloadKeyFromModelName(modelName) {
    return modelName;
  }

  keyForRelationship(key, relationship) {
    if (relationship == "belongsTo") {
      return key + "_id";
    }
    this.super(...arguments);
  }
}
