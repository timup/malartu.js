import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({

  user: service(),

  tagName: "",

  customMetric: computed("metric", function() {
    var metric = this.get("metric");
    return this.get("customMetrics").filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),

  actions: {
    clearMetric: function(customMetric, index) {
      this.clearMetric(customMetric, index);
    },

    editMetricFor: function(metric) {
      this.editMetricFor(metric);
    },

    stopEditing: function() { 
      this.stopEditing(); 
    },
  }
});
