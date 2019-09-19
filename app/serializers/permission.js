import DS from 'ember-data';
import { decamelize } from '@ember/string';

export default DS.RESTSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    return this._super(...arguments);
  },
  keyForAttribute(key, method) {
    return decamelize(key);
  }
});
