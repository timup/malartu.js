import ApplicationAdapter from "./application";
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend(UrlTemplates, {

  user: service(),

  urlTemplate: "{+host}/goals{/id}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function() {
      return this.get("user.clientId");
    }
  }
});
