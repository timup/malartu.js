import ApplicationSerializer from "./application";

export default ApplicationSerializer.extend({

  normalizeResponse(store, primaryModelClass, payload, id) {

    return this._super(...arguments);
  }
});
