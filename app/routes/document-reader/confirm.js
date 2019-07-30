import Route from "@ember/routing/route";
import { task, timeout } from "ember-concurrency";

import { A } from "@ember/array";
import ArrayProxy from "@ember/array/proxy";

export default Route.extend({
  model(params) {
    return this.get("store").findRecord("document", params.id);
  },
  afterModel(model) {
    debugger;
    this.controllerFor("document-reader").set("status", model.status);
    if (model.status !== "read") {
      this.get("reloadDataTask").perform(model);
    }
  },
  setupController(controller, model) {
    this._super(controller, model);

    let ap = ArrayProxy.create({
      content: A(
        model.rows.map(row => {
          return ArrayProxy.create({ content: A(row) });
        })
      )
    });
    
    controller.set("rows", ap);
  },
  deactivate() {
    this.controllerFor("document-reader").set("status", "start");
  },
  actions: {
    resetDocumentReader() {
      this.controllerFor("document-reader").set("status", "start");
      this.transitionTo("document-reader");
    }
  },
  reloadDataTask: task(function*(model) {
    while (model.status !== "read") {
      console.log("data task");
      yield timeout(1000);
      let newModel = yield this.get("store").findRecord("document", model.id);
      this.controllerFor("document-reader").set("status", newModel.status);
      this.set("model", newModel);
    }
  }).cancelOn("deactivate")
});
