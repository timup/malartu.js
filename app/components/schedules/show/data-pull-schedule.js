import Component from "@ember/component";
import { computed, set } from "@ember/object";
import moment from "moment";

export default Component.extend({
  updatePullTimeTrigger: false,

  daysOfWeek: computed(function () {
    return [
      { label: "Monday", value: "1" },
      { label: "Tuesday", value: "2" },
      { label: "Wednesday", value: "3" },
      { label: "Thursday", value: "4" },
      { label: "Friday", value: "5" },
      { label: "Saturday", value: "6" },
      { label: "Sunday", value: "0" },
    ];
  }),

  monthlyPulls: computed(function () {
    let pulls = [];
    new Array(46).fill().forEach((element, index) => {
      pulls.push({
        value: `${index + 1}`,
        label: `${index + 1}`,
      });
    });
    return pulls;
  }),

  monthlyIntervalOptions: computed(function () {
    let options = [];
    new Array(31).fill().forEach((element, index) => {
      options.push({
        value: `${index + 1}`,
        label: `${index + 1}`,
      });
    });
    return options;
  }),

  scheduleTimes: computed(function () {
    let times = [];
    new Array(24).fill().forEach((element, index) => {
      times.push({
        value: moment({ hour: index }).format("HH:mm"),
        label: moment({ hour: index }).format("hh:mm A"),
      });
    });
    return times;
  }),

  selectedPullTime: computed(
    "schedule.pull_time,updatePullTimeTrigger",
    function () {
      if (this.schedule.pull_time) {
        // console.log(this.schedule.pull_time)
        return this.schedule.pull_time;
      } else {
        let randomHour = Math.floor(Math.random() * 23);
        // let randomMinute = [0,10,20,30,40,50][Math.floor(Math.random() * 5)]
        let selected = moment({ hour: randomHour }).format("HH:mm");
        return selected;
      }
    }
  ),

  weeklyPulls: computed(function () {
    let pulls = [];
    new Array(14).fill().forEach((element, index) => {
      pulls.push({
        value: `${index + 1}`,
        label: `${index + 1}`,
      });
    });
    return pulls;
  }),

  actions: {
    change(field, i, value) {
      let pullSchedule = this.schedule.pull_schedule[i];
      set(pullSchedule, field, value);

      this.updateSchedule("pull_schedule");
    },

    updateTime(value) {
      let schedule = this.schedule;
      set(schedule, "pull_time", value);
      this.notifyPropertyChange("selectedPullTime");
      this.toggleProperty("updatePullTimeTrigger");
      this.updateSchedule("pull_time");
    },
  },
});
