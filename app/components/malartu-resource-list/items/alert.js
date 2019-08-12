import Component from '@ember/component';

export default Component.extend({
  actions: {
    edit(alertId) {
      return this.shortcutAction(alertId);
    }
  }
});
