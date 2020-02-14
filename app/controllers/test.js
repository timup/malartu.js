import Controller from '@ember/controller';

export default Controller.extend({
  selected: null,

  actions: {
    handleTabSelect(tabIndex) {
      this.set("selected", tabIndex);
      console.log("tab selected: ", tabIndex);
    }
  }
});
