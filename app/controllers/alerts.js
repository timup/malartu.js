import Controller from '@ember/controller';

export default Controller.extend({
  showCollapsible: false,

  actions: {
    consoleLog(args) {
      console.log(args)
    },
    toggleCollapse() {
      this.toggleProperty("showCollapsible")
    }
  }
});
