import ApplicationAdapter from "./application";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend({
  user: service(),

  urlTemplate: "{+host}/custom_metrics{?consolidate,grouping,client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    consolidate: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.consolidation;
      }
    },

    client_id: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return this.get("user.clientId");
      }
    },

    grouping: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.grouping;
      }
    }
  }
});
