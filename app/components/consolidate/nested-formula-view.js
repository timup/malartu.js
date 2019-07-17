import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  tagName: "",
  customMetric: computed("metric", function() {
    var metric = this.get("metric");
    return this.get("customMetrics").filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),
  actions: {
    editMetricFor: function(metric) {
      this.editMetricFor(metric);
    }
  }
});
