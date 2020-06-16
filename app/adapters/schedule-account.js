import ApplicationAdapter from "./application";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend({
  user: service(),

  // urlTemplate: "{+host}/schedules{/integration}/accounts",

  urlTemplate: "{+host}/schedule_accounts{/integration}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.user.clientId;
    },

    integration: function (type, id, snapshot) {
      if (snapshot && snapshot.adapterOptions) {
        return snapshot.adapterOptions.integration;
      }
    },
  },
});
