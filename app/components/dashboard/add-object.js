import Component from '@ember/component';

export default Component.extend({
  type: null,
  actions: {
    addMetric: function(metric) {
      this.sendAction("addMetric", metric);
    },
    setType: function(type) {
      console.log(type);
      this.set("type", type);
    },
  },
});
