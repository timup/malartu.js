import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from '@ember/service';

const emptyGoalsImage = "/assets/images/empty-state/goals.svg";

export default Controller.extend({
  ajax: service(),

  user: service(),

  emptyGoalsImage,

  queryParams: ["chartId", "dashboardSid"],

  chartId: null,

  dashboardSid: null,

  actions: {
    backToDashboard(dashboardId) {
      this.transitionToRoute("dashboard/show", dashboardId);
    },
    showAlertSchedule() {
      console.log("show alert schedule");
    },
    editGoal(goalId) {
      this.transitionToRoute("goals.edit", goalId);
    },
    consoleLog(args) {
      console.log(args);
    }
  },

  addGoal(label, metricUid, displayIncrement) {
    let goal = this.store.createRecord('goal', {
      customer: this.user.customer,
      displayIncrement: displayIncrement,
      green: null,
      metricUid: metricUid,
      name: label,
      operator: "greater",
      red: null,
    });

    goal.save();
  },

  addGoalsFrom(chartId, dashboardSid) {
    console.log(chartId, dashboardSid);
    
  }
});
