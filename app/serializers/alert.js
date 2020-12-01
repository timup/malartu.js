import RESTSerializer from '@ember-data/serializer/rest';
import { decamelize } from '@ember/string';

export default RESTSerializer.extend({
  keyForAttribute(key) {
    return decamelize(key);
  },

  keyForRelationship() {
    return "goal_id";
  }
});
