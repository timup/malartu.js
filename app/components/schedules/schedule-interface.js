import Component from "@ember/component";
import { computed, set } from "@ember/object";

export default Component.extend({
  monthlyPull: computed(function() {
    return this.buildArray(32);
  }),

  quarterlyPull: computed(function() {
    return this.buildArray(93);
  }),

  monthly: computed(function() {
    return this.buildArray(46);
  }),

  quarterly: computed(function() {
    return this.buildArray(126);
  }),

  buildArray: function(max) {
    var days = [];
    for (var i = 1; i < max; i++) {
      days.pushObject(String(i));
    }
    return days;
  },

  actions: {
    change: function(field, i) {
      var pullSchedule = this.get("schedule.pull_schedule")[i];
      var input = document.getElementById(field + i);

      if (input) {
        set(pullSchedule, field, input.value);
        var timeframe = document.getElementById("schedule" + i).value;
        if (timeframe == "day") {
          set(pullSchedule, "pulls", "1");
        }
        this.updateSchedule("pull_schedule");
      }
    }
  }
});
