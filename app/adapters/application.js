import RESTAdapter from '@ember-data/adapter/rest';
import { get } from "@ember/object";
import config from "malartu-frontend/config/environment";
import { inject as service } from "@ember/service";
import UrlTemplates from 'ember-data-url-templates';

export default RESTAdapter.extend(UrlTemplates, {
  user: service(),

  host: `${config.APP.backend}/i2`,

  urlTemplate: "{+host}/{pathForType}{/id}{?query}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    query: function(type, id, snapshot, query) {
      if (query) {
        return query;
      }
    }
  },

  init() {
    this._super(...arguments);

    this.set("headers", {
      "Malartu-Web-Token": this.fetchCookie("malartuToken"),
      "malartu-Web-Secret": this.fetchCookie("malartuSecret")
    });
  },

  fetchCookie: function(name) {
    var match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    if (match) return atob(match[2]);
  },

  urlForFindRecord(id, modelName, snapshot) {
    let url = this._super(...arguments);
    let query = get(snapshot, "adapterOptions.query");
    // assumes that query is a string... not key/value pair
    //
    // const params = new URLSearchParams(Object.entries(query))
    if (query) {
      url += "?" + query; // assumes no query params are present already
    }
    return url;
  }
});
