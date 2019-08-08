import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  toast: service(),
  modalOpen: true,
  saveButtonLoading: false,
  actions: {
    closeModal() {
      this.set("modalOpen", false);
      this.transitionToRoute("goals");
      this.set("modalOpen", true);
    },
    consoleLog(args) {
      console.log(args)
    },
    createNewAlert() {
      console.log('create new alert')
      this.transitionToRoute("goals.alerts", this.model.id)
    },
    handleFormSubmit(args) {
      console.log(args);
      this.send("closeModal");
    },
    save() {
      this.saveGoal();
    },
  },
  saveGoal() {
    this.set("saveButtonLoading", true);
    // TODO - save goal model using ember-data
    // 
    // this.model.save().then(function() {
    //   this.set('saveButtonLoading', false)
    //   this.transitionToRoute('goals')
    // });
    const delay = t => new Promise(resolve => setTimeout(resolve, t));
    const self = this;
    delay(1000).then(function() {
      self.set("saveButtonLoading", false);
      self.transitionToRoute("goals");
      self
        .get("toast")
        .toast({
          message:
            "Goal saved"
        });
    });
  }
});
