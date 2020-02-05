import ApplicationAdapter from "./application";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/documents{/id}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function(type, id, snapshot) {
      return this.get("user.clientId");
    },
  },
});
