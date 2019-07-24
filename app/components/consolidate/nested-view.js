import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  tagName: "",
  grouping: service(),
  user: service(),
  seletedInEditing: computed("editing.length", function() {
    var metric = this.get("metric");
    return this.get("editing").filter(function(m) {
      return m.type == metric.type && m.id == metric.id;
    }).length > 0;
  }),
  customMetric: computed("metric", function() {
    var metric = this.get("metric");
    return this.get("customMetrics").filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),
  actions: {
    moveDown: function(metric, currentIndex) {
      this.get("grouping").moveDownWithinFormula(metric, this.get("customMetric"), currentIndex, "consolidate="+this.get("filter"));
    },
    moveUp: function(metric, currentIndex) {
      this.get("grouping").moveUpWithinFormula(metric, this.get("customMetric"), currentIndex, "consolidate="+this.get("filter"));
    },
    removeCustomMetricWithin: function(customMetric, parentID) {
      console.log(customMetric, parentID);
      console.log(this.get("customMetric"));
      this.get("grouping").deleteWithin(this.get("customMetric"), customMetric, "consolidate="+this.get("filter"));
    },
    removeCustomMetric: function (customMetric) {
      this.removeCustomMetric(customMetric);
    },
    sendMoveDown: function(metric, index) {
      this.sendMoveDown(metric, index);
    },
    sendMoveUp: function(metric, index) {
      this.sendMoveUp(metric, index);
    },
    toggleMetricEditing: function(metric, parentID) {
      set(metric, "parentID", parentID);
      this.toggleMetricEditing(metric, parentID);
    },
    updateName: function(metric) {
      this.updateName(metric);
    },
  }
});
