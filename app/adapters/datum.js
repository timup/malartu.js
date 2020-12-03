import ApplicationAdapter from './application';
import { inject as service } from '@ember/service';

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/metrics{/metric_id}/data{/id}{?client_id}",

  queryUrlTemplate: '{+host}/data{?query*}{&client_id}',

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.user.clientId;
    },

    metric_id: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.metric_id;
      }
    }
  },
});
