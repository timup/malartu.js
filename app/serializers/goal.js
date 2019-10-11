import DS from "ember-data";
import { decamelize } from '@ember/string';

export default DS.RESTSerializer.extend(DS.EmbeddedRecordsMixin, {
  attrs: {
    alerts: { embedded: "always" }
  },
  keyForAttribute(key, method) {
    return decamelize(key);
  }
});
