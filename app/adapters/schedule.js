import ApplicationAdapter from './application';
import { inject as service } from '@ember/service';

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/schedules{?client_id}",

  findRecordUrlTemplate: "{+host}/schedules{/integration}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.user.clientId;
    },

    integration: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.integration;
      }
    }
  }
});
