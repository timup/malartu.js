import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  toast: service(),
  
  modalOpen: true,

  actions: {
    closeModal() {
      this.set("modalOpen", false);
      this.transitionToRoute("goals.edit", this.model.id);
      this.set("modalOpen", true);
    },
    consoleLog(args) {
      console.log(args)
    },
    editAlert() {
      console.log('edit alert')
    },
    save() {
      console.log('save alert')
    }
  }
});
