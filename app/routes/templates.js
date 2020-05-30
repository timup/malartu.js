import Route from "@ember/routing/route";
import { task } from "ember-concurrency";
import { inject as service } from '@ember/service';

export default Route.extend({

  user: service(),

  windowView: service(),

  model: function() {
    return {
      templates: this.get("templatesTask").perform()
    };
  },

  setupController(controller, model) {
    this._super(controller, model);
    controller.set("loggedIn", this.get("user.loggedIn"));
    if (!this.get("user.loggedIn")) {

      // TODO - handle logged out state at application level

      this.controllerFor("application").set("darkBackground", true);
      // this.get("windowView").close("sideBarNav");
      // this.get("windowView").close("sideNav");
    }
  },

  templatesTask: task(function*() {
    let templates = yield this.store.findAll("template");
    return templates;
  }).cancelOn("deactivate"),

  deactivate() {
    this.controller.set("showErrors", false);
    this.controller.set("buildButtonLoading", false);
    this.controller.set("searchValue", null);
    this.controller.set("integration", null);
    this.controller.set("selectedIntegrationFilter", null);
    this.controller.set("selectedCategoryFilter", null);
  }
});
