import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({

  tagName: "",

  grouping: service(),

  user: service(),

  seletedInEditing: computed("editing.length", function() {
    var metric = this.metric;
    return this.editing.filter(function(m) {
      return m.type == metric.type && m.id == metric.id;
    }).length > 0;
  }),

  customMetric: computed("metric", function() {
    var metric = this.metric;
    return this.customMetrics.filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),

  actions: {
    moveDown: function(metric, currentIndex) {
      this.grouping.moveDownWithinFormula(metric, this.customMetric, currentIndex, "consolidate="+this.filter);
    },
    moveUp: function(metric, currentIndex) {
      this.grouping.moveUpWithinFormula(metric, this.customMetric, currentIndex, "consolidate="+this.filter);
    },
    removeCustomMetricWithin: function(customMetric, parentID) {
      this.grouping.deleteWithin(this.customMetric, customMetric, "consolidate="+this.filter);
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
    updateName: function(metric, event) {
      this.updateName(metric, event.target.value);
    },
  }
});
