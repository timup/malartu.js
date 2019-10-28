import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { A } from "@ember/array";
import ordinalIndicator from "../../../utils/ordinal-indicator";

export default Controller.extend({
  toast: service(),
  modalOpen: true,
  saveButtonLoading: false,

  dailyAlertTime: "12:00am",
  weeklyAlertTime: "12:00am",
  monthlyAlertTime: "12:00am",
  quarterlyAlertTime: "12:00am",
  yearlyAlertTime: "12:00am",

  weeklyAlertDay: "Monday",
  monthlyAlertDay: 1,
  quarterlyAlertDay: 1,
  yearlyAlertDay: 1,

  dailyTimesArray: computed("model", function() {
    return A([
      { label: "12:00am", value: "12:00am" },
      { label: "1:00am", value: "1:00am" },
      { label: "2:00am", value: "2:00am" },
      { label: "3:00am", value: "3:00am" },
      { label: "4:00am", value: "4:00am" },
      { label: "5:00am", value: "5:00am" },
      { label: "6:00am", value: "6:00am" },
      { label: "7:00am", value: "7:00am" },
      { label: "8:00am", value: "8:00am" },
      { label: "9:00am", value: "9:00am" },
      { label: "10:00am", value: "10:00am" },
      { label: "11:00am", value: "11:00am" },
      { label: "12:00pm", value: "12:00pm" },
      { label: "1:00pm", value: "1:00pm" },
      { label: "2:00pm", value: "2:00pm" },
      { label: "3:00pm", value: "3:00pm" },
      { label: "4:00pm", value: "4:00pm" },
      { label: "5:00pm", value: "5:00pm" },
      { label: "6:00pm", value: "6:00pm" },
      { label: "7:00pm", value: "7:00pm" },
      { label: "8:00pm", value: "8:00pm" },
      { label: "9:00pm", value: "9:00pm" },
      { label: "10:00pm", value: "10:00pm" },
      { label: "11:00pm", value: "11:00pm" }
    ]);
  }),
  weeklyDaysArray: computed("model", function() {
    return A([
      { label: "Monday", value: "Monday" },
      { label: "Tuesday", value: "Tuesday" },
      { label: "Wednesday", value: "Wednesday" },
      { label: "Thursday", value: "Thursday" },
      { label: "Friday", value: "Friday" },
      { label: "Saturday", value: "Saturday" },
      { label: "Sunday", value: "Sunday" }
    ]);
  }),
  monthlyDaysArray: computed("model", function() {
    let range = Array.from(Array(31).keys()).map(i => {
      return { label: (i + 1).toString(), value: (i + 1).toString() };
    });
    return range;
  }),

  dailyAlertTimeHelpText: computed("dailyAlertTime", function() {
    return `Daily alerts will be sent at ${
      this.dailyAlertTime
    } the following day`;
  }),
  weeklyAlertTimeHelpText: computed("weeklyAlertTime", function() {
    return `at ${this.weeklyAlertTime} the following week`;
  }),
  monthlyAlertTimeHelpText: computed("monthlyAlertTime", function() {
    return `at ${this.monthlyAlertTime} the following month`;
  }),
  quarterlyAlertTimeHelpText: computed("quarterlyAlertTime", function() {
    return `at ${this.quarterlyAlertTime} the following quarter`;
  }),
  yearlyAlertTimeHelpText: computed("yearlyAlertTime", function() {
    return `at ${this.yearlyAlertTime} the following year`;
  }),

  weeklyAlertDayHelpText: computed("weeklyAlertDay", function() {
    return `Weekly alerts will be sent on ${this.weeklyAlertDay}`;
  }),
  monthlyAlertDayHelpText: computed("monthlyAlertDay", function() {
    return `Monthly alerts will be sent on the ${
      this.monthlyAlertDay
    }${ordinalIndicator(this.monthlyAlertDay)}`;
  }),
  quarterlyAlertDayHelpText: computed("quarterlyAlertDay", function() {
    return `Quarterly alerts will be sent on the ${
      this.quarterlyAlertDay
    }${ordinalIndicator(this.quarterlyAlertDay)} day`;
  }),
  yearlyAlertDayHelpText: computed("yearlyAlertDay", function() {
    return `Yearly alerts will be sent on the ${
      this.yearlyAlertDay
    }${ordinalIndicator(this.yearlyAlertDay)} day`;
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
    }
  },
  saveAlertSchedule() {
    this.set("saveButtonLoading", true);
    console.log("saving alert schedule");
  }
});
