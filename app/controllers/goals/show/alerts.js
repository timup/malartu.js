import Controller from '@ember/controller';

export default Controller.extend({
  actions: {
    closeModal() {
      console.log("close modal");
    },
    editAlert() {
      console.log("edit alert");
    },
    consoleLog(args) {
      console.log(args);
    }
  }
});
