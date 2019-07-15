import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  tagName: "",
  seletedInEditing: computed("editing.length", function() {
    var metric = this.get("metric");
    return this.get("editing").filter(function(m) {
      return m.type == metric.type && m.id == metric.id;
    }).length > 0;
  }),
  actions: {
    moveTo: function(metric) { this.moveTo(metric); },
  }
});
