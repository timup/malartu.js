import Component from '@ember/component';

export default Component.extend({
  type: null,
  actions: {
    setType: function(type) {
      this.set("type", type);
    },
  },
});
