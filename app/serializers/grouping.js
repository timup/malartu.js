import RESTSerializer from '@ember-data/serializer/rest';
import { v4 } from 'uuid';

export default RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    payload.groupings = payload.sections;
    delete payload.sections;

    payload.groupings.forEach((grouping) => {
      grouping.id = v4();
    });
    
    return this._super(...arguments);
  }
});
