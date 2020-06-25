import Component from '@ember/component';
import { computed, set } from "@ember/object";
import moment from "moment";

export default Component.extend({
  schedule: null,

  monthlyPulls: computed(function() {
    let pulls = [];
    new Array(32).fill().forEach((element, index) => {
      pulls.push({
        value: `${index + 1}`,
        label: `${index + 1}`
      })
    })
    return pulls;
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

  weeklyPulls: computed(function() {
    let pulls = [];
    new Array(14).fill().forEach((element, index) => {
      pulls.push({
        value: `${index + 1}`,
        label: `${index + 1}`
      })
    })
    return pulls;
  }),

  actions: {
    change(field, i, value) {
      let pullSchedule = this.schedule.pull_schedule[i]
      set(pullSchedule, field, value);

      this.updateSchedule("pull_schedule");
    },

    updateTime(value) {
      let schedule = this.schedule;
      set(schedule, "pull_time", value);
      this.updateSchedule("pull_time");
    }
  }
});