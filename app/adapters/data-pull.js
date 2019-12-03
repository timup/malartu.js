import ApplicationAdapter from "./application";
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from '@ember/service';

export default ApplicationAdapter.extend(UrlTemplates, {
  router: service(),
  queryUrlTemplate: "{+host}/{dataPullType}/data_pulls{?query*}",
  queryRecordUrlTemplate: "{+host}/{dataPullType}/data_pulls{/id}{?query*}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    dataPullType: function(type, id, snapshot, query) {
      if(query && query.admin) {
        return "admin";
      }else{
        return "";
      }
    },
    id: function(type, id, snapshot, query) {
      if(query && query.id) {
        return query.id;
      }else{
        return "";
      }
    },
  }
});
