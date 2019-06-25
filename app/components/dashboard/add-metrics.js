import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  actions: {
    addMetric: function(metric) {
      this.sendAction("addMetric", metric);
    },
    setType: function(type) {
      this.set("type", type);
    },
    setParentType: function(type) {
      this.sendAction("setType", type);
    },
  }
});
