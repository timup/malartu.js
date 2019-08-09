import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  toast: service(),
  modalOpen: true,
  saveButtonLoading: false,
  actions: {
    closeModal() {
      this.model.rollbackAttributes();
      this.set("modalOpen", false);
      this.transitionToRoute("goals");
      this.set("modalOpen", true);
    },
    consoleLog(args) {
      console.log(args);
    },
    createNewAlert() {
      console.log("create new alert");
      this.transitionToRoute("goals.alerts", this.model.id);
    },
    save() {
      this.saveGoal();
    }
  },
  saveGoal() {
    this.set("saveButtonLoading", true);

    this.model
      .save()
      .then(function() {
        this.set("saveButtonLoading", false);
        this.transitionToRoute("goals");
        this.get("toast").toast({ message: "Goal saved" });
      })
      .catch(error => {
        this.model.rollbackAttributes();
        this.set("saveButtonLoading", false);
        this.transitionToRoute("goals");
        this.get("toast").toast({ message: error });
      });
  }
});
