import Controller from '@ember/controller';

export default Controller.extend({
  actions: {
    consoleLog(args) {
      console.log(args);
    }
  }
});
