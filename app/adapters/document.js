import DS from "ember-data";
import PreventSaveAdapter from '../mixins/prevent-save-adapter'

export default DS.JSONAPIAdapter.extend(PreventSaveAdapter, {
  host: "http://localhost:4000/i2/",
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
