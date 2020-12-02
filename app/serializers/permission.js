import RESTSerializer from '@ember-data/serializer/rest';
import { decamelize } from '@ember/string';
import { assign } from '@ember/polyfills';

export default RESTSerializer.extend({

  normalizeResponse(store, primaryModelClass, payload, id) {
    return this._super(...arguments);
  },

  keyForAttribute(key, method) {
    return decamelize(key);
  },

  serializeIntoHash: function(hash, type, record, options) {
    this._super(hash, type, record, options);

    let permissionData = hash.permission;
    delete hash.permission;
    assign(hash, permissionData);
  }
});
