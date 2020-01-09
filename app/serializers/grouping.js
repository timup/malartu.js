import DS from 'ember-data';

export default DS.RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    payload.groupings = payload.sections;

    payload.groupings.forEach((grouping, index) => {
      grouping.id = index;
    });
    
    return this._super(...arguments);
  }
});
