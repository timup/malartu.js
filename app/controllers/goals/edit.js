import Controller from '@ember/controller';

export default Controller.extend({
  modalOpen: true,
  actions: {
    closeModal() {
      this.set('modalOpen', false)
      this.transitionToRoute('goals')
      this.set('modalOpen', true)
    },
    handleFormSubmit(args) {
      console.log(args)
      this.send('closeModal')
    },
    consoleLog(args) {
      console.log(args)
    }
  }
});
