import Controller from '@ember/controller';

export default Controller.extend({
  selected: 0,

  actions: {
    handleTabSelect(tabIndex) {
      this.set("selected", tabIndex);
    }
  }
});
