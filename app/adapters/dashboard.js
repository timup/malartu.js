import ApplicationAdapter from './application';
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend(UrlTemplates, {
  user: service(),

  urlTemplate: "{+host}/dashboards/{dashboardSid}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    dashboardSid: function(type, id, snapshot, query) {
      return query.dashboardSid;
    },
    client_id: function() {
      return this.get("user.clientId");
    }
  }
});
