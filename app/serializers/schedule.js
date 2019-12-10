import DS from 'ember-data';

export default DS.RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    delete payload.integrations
    delete payload.limited
    
    return this._super(...arguments);
  }
});
