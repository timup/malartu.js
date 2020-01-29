import ApplicationAdapter from './application';
import { v4 } from 'uuid';

export default ApplicationAdapter.extend({
  urlTemplate: "{+host}/groupings",

  findAllUrlTemplate: "{+host}/custom_metrics/pluck{?by,client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    by: function(type, id, snapshot) {
      return "grouping"
    },

    client_id: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return this.get("user.clientId");
      }
    },
  },

  generateIdForRecord(store, type, inputProperties) {
    return v4();
  }
});
