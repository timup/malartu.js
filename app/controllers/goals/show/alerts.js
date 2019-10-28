import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  toast: service(),

  addButtonLoading: false,

  modalOpen: true,

  newAlertName: "",

  newAlertDestination: "email",

  newAlertIdentifier: "",

  selectedItems: "",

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
    this.set('addButtonLoading', true);

    let alert = this.store.createRecord("alert", {
      name: this.get("newAlertName"),
      delivery: this.get("newAlertDestination"),
      identifier: this.get("newAlertIdentifier"),
      goal: this.get("model.goal.value")
    });

    alert
      .save()
      .then(() => {
        this.resetAlertForm()
        this.get("toast").toast({ message: "Alert created" });
      })
      .catch(error => {
        this.set('addButtonLoading', false);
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
        // this.get("toast").toast({ message: "Alert deleted" });
      })
      .catch(error => {
        alert.rollbackAttributes();
        console.log(error);
      });
  },

  resetAlertForm() {
    this.setProperties({
      newAlertName: "",
      newAlertDestination: "email",
      newAlertIdentifier: "",
      addButtonLoading: false
    });
  }
});
