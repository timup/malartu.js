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
  seletedInEditing: computed("editing.length", function() {
    var metric = this.get("metric");
    return this.get("editing").filter(function(m) {
      return m.type == metric.type && m.id == metric.id;
    }).length > 0;
  }),
  isTopLevel: computed("metric.formula", function() {
    var filtered = this.get("metric.formula").filter(function(m) {
      return ['metric', 'user_defined', 'custom'].includes(m.type);
    });
    var kinds = filtered.mapBy("type");
    return kinds.uniq() != ["custom"];
  }),
  actions: {
    moveTo: function(metric, popover) { this.moveTo(metric, popover); },
  }
});
