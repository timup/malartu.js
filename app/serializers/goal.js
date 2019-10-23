import DS from "ember-data";
import { decamelize } from "@ember/string";
import { merge } from '@ember/polyfills';

export default DS.RESTSerializer.extend(DS.EmbeddedRecordsMixin, {

  attrs: {
    alerts: { embedded: "always" }
  },

  keyForAttribute(key) {
    return decamelize(key);
  },

  serializeIntoHash: function(hash, type, record, options) {
    this._super(hash, type, record, options);

    let goalData = hash.goal;
    delete hash.goal;
    merge(hash, goalData);
    
    if (record.adapterOptions) {
      merge(hash, record.adapterOptions);
    }
  }
});
