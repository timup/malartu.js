import Route from "@ember/routing/route";
import { task } from "ember-concurrency";
import { inject as service } from "@ember/service";

export default Route.extend({
  user: service(),

  model: function(params) {
    return {
      template: this.get("templateTask").perform(params)
    };
  },

  setupController(controller, model) {
    this._super(controller, model);
    controller.set("loggedIn", this.get("user.loggedIn"));

    if (!this.get("user.loggedIn")) {
      this.controllerFor("application").set("darkBackground", false);
    }
  },

  templateTask: task(function*(params) {
    let template = yield this.store.findRecord("template", params.template_id);
    return template;
  }).cancelOn("deactivate")
});
