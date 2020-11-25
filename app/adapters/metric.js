import ApplicationAdapter from './application';
import { inject as service } from '@ember/service';

export default ApplicationAdapter.extend({
  user: service(),

  findAllUrlTemplate: "{+host}/metrics{?client_id}",

  findRecordUrlTemplate: "{+host}/metrics{/id}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.user.clientId;
    }
  }
});
