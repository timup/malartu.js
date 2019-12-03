import DS from 'ember-data';
import { decamelize } from '@ember/string';

export default DS.RESTSerializer.extend({
  keyForAttribute(key) {
    return decamelize(key);
  },

  normalizeResponse(store, primaryModelClass, payload) {
    let { theme, view } = payload;

    payload.dashboard.theme = theme;
    payload.dashboard.view = view;

    return this._super(...arguments);
  }
});
