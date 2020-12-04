import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed, set } from "@ember/object";
import { A } from "@ember/array";
import ordinalIndicator from "../../../utils/ordinal-indicator";
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),
  toast: service(),
  modalOpen: true,
  saveButtonLoading: false,

  alertSchedule: computed("user.filter", function () {
    return this.alertScheduleTask.perform();
  }),

  alertScheduleTask: task(function* () {
    return yield this.ajax.request("/i2/alert_schedule").then(
      (r) => {
        return r.alert_schedule;
      },
      () => {
        return {};
      }
    );
  }),

  weeklyAlertDay: 1,
  monthlyAlertDay: 1,
  quarterlyAlertDay: 1,
  yearlyAlertDay: 1,

  dailyTimesArray: computed("model", function () {
    return A([
      { label: "12:00am", value: 0 },
      { label: "1:00am", value: 1 },
      { label: "2:00am", value: 2 },
      { label: "3:00am", value: 3 },
      { label: "4:00am", value: 4 },
      { label: "5:00am", value: 5 },
      { label: "6:00am", value: 6 },
      { label: "7:00am", value: 7 },
      { label: "8:00am", value: 8 },
      { label: "9:00am", value: 9 },
      { label: "10:00am", value: 10 },
      { label: "11:00am", value: 11 },
      { label: "12:00pm", value: 12 },
      { label: "1:00pm", value: 13 },
      { label: "2:00pm", value: 14 },
      { label: "3:00pm", value: 15 },
      { label: "4:00pm", value: 16 },
      { label: "5:00pm", value: 17 },
      { label: "6:00pm", value: 18 },
      { label: "7:00pm", value: 19 },
      { label: "8:00pm", value: 20 },
      { label: "9:00pm", value: 21 },
      { label: "10:00pm", value: 22 },
      { label: "11:00pm", value: 23 },
    ]);
  }),
  weeklyDaysArray: computed("model", function () {
    return A([
      { label: "Monday", value: 1 },
      { label: "Tuesday", value: 2 },
      { label: "Wednesday", value: 3 },
      { label: "Thursday", value: 4 },
      { label: "Friday", value: 5 },
      { label: "Saturday", value: 6 },
      { label: "Sunday", value: 7 },
    ]);
  }),
  monthlyDaysArray: computed("model", function () {
    let range = Array.from(Array(31).keys()).map((i) => {
      return { label: (i + 1).toString(), value: i + 1 };
    });
    return range;
  }),

  dailyAlertTimeHelpText: computed("alertSchedule.value.dayhour", function () {
    if (this.alertSchedule.isSuccessful) {
      let chosen = this.alertSchedule.value.dayhour;
      let value = this.dailyTimesArray.filter(function (t) {
        return t.value == chosen;
      })[0];
      return `Daily alerts will be sent at ${value.label} the following day`;
    } else {
      return "";
    }
  }),
  weeklyAlertTimeHelpText: computed(
    "alertSchedule.value.weekhour",
    function () {
      if (this.alertSchedule.isSuccessful) {
        let chosen = this.alertSchedule.value.weekhour;
        let value = this.dailyTimesArray.filter(function (t) {
          return t.value == chosen;
        })[0];
        return `at ${value.label} the following week`;
      } else {
        return "";
      }
    }
  ),
  monthlyAlertTimeHelpText: computed(
    "alertSchedule.value.monthhour",
    function () {
      if (this.alertSchedule.isSuccessful) {
        let chosen = this.alertSchedule.value.monthhour;
        let value = this.dailyTimesArray.filter(function (t) {
          return t.value == chosen;
        })[0];
        return `at ${value.label} the following month`;
      } else {
        return "";
      }
    }
  ),
  quarterlyAlertTimeHelpText: computed(
    "alertSchedule.value.quarterhour",
    function () {
      if (this.alertSchedule.isSuccessful) {
        let chosen = this.alertSchedule.value.quarterhhour;
        let value = this.dailyTimesArray.filter(function (t) {
          return t.value == chosen;
        })[0];
        return `at ${value.label} the following quarter`;
      } else {
        return "";
      }
    }
  ),
  yearlyAlertTimeHelpText: computed(
    "alertSchedule.value.yearhour",
    function () {
      if (this.alertSchedule.isSuccessful) {
        let chosen = this.alertSchedule.value.yearhour;
        let value = this.dailyTimesArray.filter(function (t) {
          return t.value == chosen;
        })[0];
        return `at ${value.label} the following year`;
      } else {
        return "";
      }
    }
  ),

  weeklyAlertDayHelpText: computed("alertSchedule.value.weekday", function () {
    let chosen = this.alertSchedule.value.weekday;
    let value = this.weeklyDaysArray.filter(function (t) {
      return t.value == chosen;
    })[0];
    return `Weekly alerts will be sent on ${value.label}`;
  }),
  monthlyAlertDayHelpText: computed(
    "alertSchedule.value.monthday",
    function () {
      let chosen = this.alertSchedule.value.monthday;
      let value = this.monthlyDaysArray.filter(function (t) {
        return t.value == chosen;
      })[0];
      return `Monthly alerts will be sent on the ${
        value.label
      }${ordinalIndicator(value.label)}`;
    }
  ),
  quarterlyAlertDayHelpText: computed(
    "alertSchedule.value.quarterday",
    function () {
      let chosen = this.alertSchedule.value.quarterday;
      let value = this.monthlyDaysArray.filter(function (t) {
        return t.value == chosen;
      })[0];
      return `Quarterly alerts will be sent on the ${
        value.label
      }${ordinalIndicator(value.label)} day`;
    }
  ),
  yearlyAlertDayHelpText: computed("alertSchedule.value.yearday", function () {
    let chosen = this.alertSchedule.value.yearday;
    let value = this.monthlyDaysArray.filter(function (t) {
      return t.value == chosen;
    })[0];
    console.log(chosen, value);
    return `Yearly alerts will be sent on the ${
      value.label
    }${ordinalIndicator(value.label)} day`;
  }),

  actions: {
    closeModal() {
      // this.model.rollbackAttributes();
      this.set("modalOpen", false);
      this.transitionToRoute("goals");
      this.set("modalOpen", true);
    },
    save() {
      this.saveAlertSchedule();
    },
    setValue(field, value) {
      set(this.alertSchedule.value, field, Number(value));
    },
  },
  saveAlertSchedule() {
    this.set("saveButtonLoading", true);
    this.ajax
      .put("/i2/alert_schedule", { alert_schedule: this.alertSchedule.value })
      .then(
        () => {
          this.set("saveButtonLoading", false);
          this.send("closeModal");
        },
        (e) => {
          this.set("saveButtonLoading", false);
          this.toast.toast({ response: e });
        }
      );
  },
});
