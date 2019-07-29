import Controller from "@ember/controller";
import { computed } from "@ember/object";

export default Controller.extend({
  actions: {
    backToDashboard(dashboardId) {
      this.transitionToRoute('dashboard/show', dashboardId)
    },
    showAlertSchedule() {
      console.log('show alert schedule')
    }
  }
});
