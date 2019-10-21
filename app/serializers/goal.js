import DS from "ember-data";
import { decamelize, underscore } from "@ember/string";
import { merge } from '@ember/polyfills';

export default DS.RESTSerializer.extend(DS.EmbeddedRecordsMixin, {

  attrs: {
    alerts: { embedded: "always" }
  },

  keyForAttribute(key, method) {
    // if (method === "serialize") {
      return decamelize(key);
    // } else {
    //   return underscore(key);
    // }
  },

  serializeIntoHash: function(hash, type, record, options) {
    this._super(hash, type, record, options);

    // debugger;

    let goalData = hash.goal;
    delete hash.goal;
    merge(hash, goalData);
    
    if (record.adapterOptions) {
      merge(hash, record.adapterOptions);
    }
  }
});
