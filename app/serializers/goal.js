import RESTSerializer, {
  EmbeddedRecordsMixin
} from '@ember-data/serializer/rest';
import { decamelize } from "@ember/string";
import { assign } from '@ember/polyfills';

export default RESTSerializer.extend(EmbeddedRecordsMixin, {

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
    assign(hash, goalData);
    
    if (record.adapterOptions) {
      assign(hash, record.adapterOptions);
    }
  }
});
