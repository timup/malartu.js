import RESTSerializer from '@ember-data/serializer/rest';

export default RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    delete payload.integrations
    delete payload.limited
    
    return this._super(...arguments);
  }
});
