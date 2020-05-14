import Component from "@ember/component";
import { computed, set } from "@ember/object";
import moment from "moment";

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

  scheduleTimes: computed(function() {
    let times = [];
    new Array(24).fill().forEach((element, index) => {
      times.push({
        value: moment({ hour: index }).format("HH:mm"),
        label: moment({ hour: index }).format("hh:mm A")
      });
    });
    return times;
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
    },

    updateTime(value) {
      let schedule = this.get("schedule");

      set(schedule, "pull_time", value);

      this.updateSchedule("pull_time");
    }
  }
});
