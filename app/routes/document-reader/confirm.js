import Route from "@ember/routing/route";
import { task, timeout } from "ember-concurrency";

import { A } from "@ember/array";
import ArrayProxy from "@ember/array/proxy";

export default Route.extend({
  
  model(params) {
    return this.get("store").findRecord("document", params.id);
  },

  afterModel(model) {
    const parentController = this.controllerFor("document-reader");
    parentController.set("status", model.status);

    if (model.status !== "read") {
      this.get("reloadDataTask").perform(model);
    }
  },

  setupController(controller, model) {
    this._super(controller, model);

    let rows = this.buildRows(model.rows);
    controller.set("rows", rows);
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

  buildRows(rows) {
    return ArrayProxy.create({
      content: A(
        rows.map(row => {
          return ArrayProxy.create({ content: A(row) });
        })
      )
    });
  },

  reloadDataTask: task(function*(model) {
    const parentController = this.controllerFor("document-reader");
    const controller = this.controllerFor("document-reader.confirm");

    while (model.status !== "read") {
      yield timeout(1000);
      let newModel = yield this.get("store").findRecord("document", model.id);
      parentController.set("status", newModel.status);
      let rows = this.buildRows(newModel.rows);
      controller.set("rows", rows);
      this.set("model", newModel);
    }
  }).cancelOn("deactivate"),

  resetController(controller, isExiting, transition) {
    if (isExiting && transition.targetName !== "error") {
      controller.set("showDataMissingModal", false);
      controller.set("showConfirmSuccessModal", false);
    }
  }
});
