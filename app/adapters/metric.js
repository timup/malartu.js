import ApplicationAdapter from './application';
import { inject as service } from '@ember/service';

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/metrics{/id}{?client_id}",

  queryUrlTemplate: '{+host}/metrics{?query*}{&client_id}',

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.user.clientId;
    }
  },

  urlForFindBelongsTo(id, modelName, snapshot) {
    debugger;
  }
});
