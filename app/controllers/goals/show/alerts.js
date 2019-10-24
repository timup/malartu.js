import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  toast: service(),

  modalOpen: true,

  selectedItems: "",

  newAlertName: "",

  newAlertDestination: "email",

  actions: {
    addAlert() {
      this.createAlert();
    },
    closeModal() {
      // this.set("modalOpen", false);
      this.transitionToRoute("goals.show");
    },
    deleteAlerts() {
      this.get("selectedItems").forEach(alertId => {
        this.deleteAlert(alertId);
      });
    },
    consoleLog(args) {
      console.log(args);
    }
  },

  createAlert() {
    let alert = this.store.createRecord("alert", {
      name: this.get("newAlertName"),
      delivery: this.get("newAlertDestination"),
      goal: this.get("model.goal.value")
    });

    alert
      .save()
      .then(() => {
        this.toast("Alert created");
      })
      .catch(error => {
        alert.rollbackAttributes();
        console.log(error);
      });
  },

  deleteAlert(alertId) {
    let alert = this.store.peekRecord("alert", alertId);

    alert
      .destroyRecord()
      .then(() => {
        this.get("selectedItems").removeObject(alertId);
      })
      .catch(error => {
        alert.rollbackAttributes();
        console.log(error);
      });
  }
});
