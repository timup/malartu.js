import ApplicationAdapter from './application';
import UrlTemplates from "ember-data-url-templates";
import { inject as service } from "@ember/service";
import { get } from '@ember/object';

export default ApplicationAdapter.extend(UrlTemplates, {
  user: service(),

  urlTemplate: "{+host}/dashboards/{dashboardSid}/permissions{/id}{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    dashboardSid: function(type, id, snapshot, query) {
      if (snapshot && snapshot.adapterOptions) {
        return snapshot.adapterOptions.dashboardSid
      } else {
        return query.dashboardSid;
      }
    },
    // client_id: function() {
    //   return this.get("user.clientId");
    // }
  },

  // existing implementation without UrlTemplates to support
  // client vs customer routes on backend
  // 
  // https://github.com/emberjs/data/blob/v3.13.1/packages/adapter/addon/rest.js#L503
  findAll: function(store, type, sinceToken, snapshotRecordArray) {
    var query, url;
    if (sinceToken) { query = { since: sinceToken }; }

    let prefix = get(snapshotRecordArray, 'adapterOptions.prefix') || '';
    url = `${this.host}${prefix}${this.pathForType(type.modelName, null, null, 'findAll')}`;

    return this.ajax(url, 'GET', { data: query });
  },
});
