import Route from "@ember/routing/route";
import { A } from "@ember/array";
import { computed } from "@ember/object";
import ArrayProxy from "@ember/array/proxy";
import { inject as service } from "@ember/service";

import { task, timeout } from "ember-concurrency";

export default Route.extend({
  user: service(),

  pollRetryCount: 0,

  model(params) {
    return this.store.findRecord("document", params.document_id, {
      adapterOptions: { query: this.get('user.filter') }
    });
  },

  setupController(controller, model) {
    const parentController = this.controllerFor("document-reader");
    parentController.set("status", model.status);

    if (model.status !== "read") {
      this.reloadDataTask.perform(model);
    } else {
      let rows = this.buildRows(model.rows);
      controller.set("rows", rows);
    }

    this._super(controller, model);
  },

  deactivate() {
    this.controllerFor("document-reader").set("status", "start");
  },

  actions: {
    resetDocumentReader() {
      this.controllerFor("document-reader").setProperties({
        acceptedFiles: "",
        files: "",
        rejectedFiles: "",
        status: "start",
        showDocReader: true
      });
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

    while (model.status !== "read" && this.pollRetryCount < 30) {
      yield timeout(1000);

      if (this.pollRetryCount >= 29) {
        parentController.setProperties({
          showWarnings: true,
          status: "start",
          warningMessage: "The connection timed out.  Please try again."
        });
        yield this.transitionTo("document-reader");
      }

      let newModel = yield this.store.findRecord("document", model.id, {
        adapterOptions: { query: this.get('user.filter') }
      });

      parentController.set("status", newModel.status);
      let rows = this.buildRows(newModel.rows);
      controller.set("rows", rows);
      this.set("currentModel", newModel);
      this.incrementProperty("pollRetryCount");
    }
  }).cancelOn("deactivate"),

  resetController(controller, isExiting, transition) {
    if (isExiting && transition.targetName !== "error") {
      controller.set("showDataMissingModal", false);
      controller.set("showConfirmSuccessModal", false);
    }
  }
});
