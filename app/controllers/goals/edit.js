import Controller from "@ember/controller";

export default Controller.extend({
  modalOpen: true,
  saveButtonLoading: false,
  actions: {
    closeModal() {
      this.set("modalOpen", false);
      this.transitionToRoute("goals");
      this.set("modalOpen", true);
    },
    handleFormSubmit(args) {
      console.log(args);
      this.send("closeModal");
    },
    save() {
      this.saveGoal();
    }
  },
  saveGoal() {
    this.set("saveButtonLoading", true);
    // this.model.save().then(function() {
    //   this.set('saveButtonLoading', false)
    //   this.transitionToRoute('goals')
    // });
    const delay = t => new Promise(resolve => setTimeout(resolve, t));
    const self = this;
    delay(1000).then(function() {
      self.set("saveButtonLoading", false);
      self.transitionToRoute("goals");
    });
  }
});
