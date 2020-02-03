import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model: function(params) {
    return {
      template: this.get("templateTask").perform(params)
    };
  },

  deactivate() {
    this.controller.set("hasRequiredSchedules", true);
  },

  templateTask: task(function*(params) {
    let template = yield this.store.findRecord("template", params.template_id);
    return template;
  }).cancelOn("deactivate")
});
