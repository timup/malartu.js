import Component from "@ember/component";
import { computed, set } from "@ember/object";
import { inject as service } from "@ember/service";

export default Component.extend({
  tagName: "",

  grouping: service(),

  user: service(),

  seletedInEditing: computed("editing.length", function() {
    var metric = this.get("metric");
    return (
      this.get("editing").filter(function(m) {
        return m.type == metric.type && m.id == metric.id;
      }).length > 0
    );
  }),

  customMetric: computed("metric", function() {
    var metric = this.get("metric");
    return this.get("customMetrics").filter(function(m) {
      return m.id == metric.id;
    })[0];
  }),

  actions: {
    updateName: function(metric, event) {
      set(metric, "name", event.target.value);
      this.get("grouping").save(metric, "grouping=" + this.get("section.name"));
    },

    delete: function(metric) {
      this.get("grouping").deleteWithin(
        this.get("customMetric"),
        metric,
        "grouping=" + this.get("section.name")
      );
    },

    sendDelete: function(metric) {
      this.delete(metric);
    },

    sendMoveUp: function(metric, index) {
      this.moveUp(metric, index);
    },

    sendMoveDown: function(metric, index) {
      this.moveDown(metric, index);
    },

    moveDown: function(metric, currentIndex) {
      this.get("grouping").moveDownWithinFormula(
        metric,
        this.get("customMetric"),
        currentIndex,
        "grouping=" + this.get("section.name")
      );
    },

    moveUp: function(metric, currentIndex) {
      this.get("grouping").moveUpWithinFormula(
        metric,
        this.get("customMetric"),
        currentIndex,
        "grouping=" + this.get("section.name")
      );
    },

    toggleMetricEditing: function(metric, parentID) {
      set(metric, "parentID", parentID);
      this.toggleMetricEditing(metric, parentID);
    }
  }
});
