import DS from "ember-data";
import config from 'malartu-frontend/config/environment';

export default DS.RESTAdapter.extend({
  host: `${config.APP.backend}/i2`,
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
  }
});
