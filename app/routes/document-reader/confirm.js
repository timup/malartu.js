import Route from "@ember/routing/route";
import { task, timeout } from "ember-concurrency";

export default Route.extend({
  model(params) {
    return this.get("store").find("document", params.id);
  },
  afterModel(model) {
    this.controllerFor("document-reader").set("status", model.status);
    if (model.status === "reading") {
      this.get("reloadDataTask").perform(model);
    }
  },
  deactivate() {
    this.controllerFor("document-reader").set("status", "start");
  },
  actions: {
    error: function(error) {
      // TODO - route error callback handling here. Necessary?
      console.log(error);
    },
    resetDocumentReader() {
      this.controllerFor("document-reader").set("status", "start");
      this.transitionTo("document-reader");
    }
  },
  reloadDataTask: task(function*(model) {
    while (model.status !== "read") {
      console.log("data task");
      yield timeout(500);
      let newModel = yield this.get("store").find("document", model.id);
      this.controllerFor("document-reader").set("status", newModel.status);
      this.set("model", newModel);
    }
  }).cancelOn("deactivate")
});
