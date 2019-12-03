import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({

  model: function() {
    return {
      templates: this.get("templatesTask").perform()
    };
  },

  templatesTask: task(function*() {
    let templates = yield this.store.findAll("template");
    return templates;
  }).cancelOn("deactivate"),

  deactivate() {
    this.controller.set("showErrors", false);
    this.controller.set("buildButtonLoading", false);
    this.controller.set("searchValue", null);
  }
});
