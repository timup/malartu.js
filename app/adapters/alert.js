import ApplicationAdapter from "./application";
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend(UrlTemplates, {
  user: service(),

  urlTemplate: "{+host}/goals/{goalId}/alerts{/id}{?client_id}",

  findAllUrlTemplate: "{+host}/alerts{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    goalId: function(type, id, snapshot, query) {
      if (query && query.goalId) {
        return query.goalId;
      } else {
        return snapshot.belongsTo("goal").id;
      }
    },
    client_id: function() {
      return this.get("user.clientId");
    }
  }
});
