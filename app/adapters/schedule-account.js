import ApplicationAdapter from "./application";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/schedules{/integration}/accounts",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    integration: function (type, id, snapshot) {
      if (snapshot && snapshot.adapterOptions) {
        return snapshot.adapterOptions.integration;
      }
    },
  },
});
