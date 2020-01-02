import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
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

  actions: {
    addClient: function() {
      this.toggleProperty("addingClient");
    },

    setMode: function(mode) {
      this.set("mode", mode);
    }
  }
});
