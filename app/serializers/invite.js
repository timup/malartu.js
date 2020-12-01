import RESTSerializer from '@ember-data/serializer/rest';
import { decamelize } from '@ember/string';

export default RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    return this._super(...arguments);
  },
  keyForAttribute(key) {
    return decamelize(key);
  }
});
