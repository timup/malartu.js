import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { task } from "ember-concurrency"

export default Controller.extend({
  ajax: service(),
  user: service(),

  addingClient: false,

  mode: "consolidate", // consolidate groupint

  isLoading: computed(
    "model.{clients.isRunning,consolidation.isRunning}",
    function() {
      let isLoading =
        this.get("model.clients.isRunning") ||
        this.get("model.consolidation.isRunning");

      return isLoading;
    }
  ),

  customMetrics: computed("user.filter", function() {
    return this.customMetricsTask.perform();
  }),
  customMetricsTask: task(function* () {
    return yield this.get("ajax")
      .request("/i2/custom_metrics?consolidate=" + this.model.consolidation.value.value)
      .then(
        response => {
          return response.custom_metrics;
        },
        () => {}
      );
  }),

  actions: {
    addClient: function() {
      this.toggleProperty("addingClient");
    },

    addToDashboard(dashboard) {
      console.log(this.addingToAs);
      console.log(dashboard);
      console.log(this.customMetrics.value);
    },

    setMode: function(mode) {
      this.set("mode", mode);
    }
  }
});
