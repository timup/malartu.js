import ApplicationAdapter from "./application";
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from "@ember/service";

export default ApplicationAdapter.extend(UrlTemplates, {

  router: service(),

  user: service(),

  findAllUrlTemplate: "{+host}/schedules/{integration}/pulls{?client_id}",

  queryUrlTemplate: "{+host}/{dataPullType}/data_pulls{?query*}",

  queryRecordUrlTemplate: "{+host}/{dataPullType}/data_pulls{/id}{?query*}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {

    dataPullType: function (type, id, snapshot, query) {
      if (query && query.admin) {
        return "admin";
      } else {
        return "";
      }
    },

    id: function (type, id, snapshot, query) {
      if (query && query.id) {
        return query.id;
      } else {
        return "";
      }
    },

    filter: function () {
      return this.user.filter;
    },

    client_id: function() {
      return this.user.clientId;
    },

    integration: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.integration;
      }
    }

  },
});
