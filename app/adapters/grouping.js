import ApplicationAdapter from './application';
import { v4 } from 'uuid';

export default ApplicationAdapter.extend({
  urlTemplate: "{+host}/groupings",

  findAllUrlTemplate: "{+host}/custom_metrics/pluck{?by}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    by: function(type, id, snapshot) {
      return "grouping"
    }
  },

  generateIdForRecord(store, type, inputProperties) {
    return v4();
  }
});
