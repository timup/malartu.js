import Controller from "@ember/controller";
import { computed } from "@ember/object";

const emptyGoalsImage = '/assets/images/empty-state/goals.svg';

export default Controller.extend({
  goals: computed("model.goals", function() {
    return this.model.goals;
  }),
  
  emptyGoalsImage,

  actions: {
    backToDashboard(dashboardId) {
      this.transitionToRoute("dashboard/show", dashboardId);
    },
    showAlertSchedule() {
      console.log("show alert schedule");
    },
    editGoal(goalId) {
      this.transitionToRoute('goals.edit', goalId)
    },
    consoleLog(args) {
      console.log(args)
    }
  }
});
