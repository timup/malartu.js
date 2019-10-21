import Controller from "@ember/controller";
// import { computed } from "@ember/object";
import { inject as service } from "@ember/service";
import layout from "../templates/goals";

const emptyGoalsImage = "/assets/images/empty-state/goals.svg";

export default Controller.extend({
  ajax: service(),

  user: service(),

  layout,

  emptyGoalsImage,

  queryParams: ["chartId", "dashboardSid"],

  chartId: null,

  dashboardSid: null,

  selectedItems: "",

  actions: {
    backToDashboard(dashboardId) {
      this.transitionToRoute("dashboard/show", dashboardId);
    },

    deleteGoals() {
      this.get("selectedItems").forEach(goalId => {
        this.deleteGoal(goalId);
      });
    },

    editGoal(goalId) {
      this.transitionToRoute("goals.edit", goalId);
    },

    consoleLog(args) {
      console.log(args);
    },

    showAlertSchedule() {
      console.log("show alert schedule");
    }
  },

  addGoal(metric, displayIncrement) {
    let goal = this.store.createRecord("goal", {
      displayIncrement: displayIncrement,
      green: 0,
      metricId: metric.metric_id,
      name: metric.name,
      operator: "greater",
      red: 0,
      userDefined: metric.user_defined,
      custom: metric.custom
    });

    goal
      .save({
        adapterOptions: { filter: this.get("user.filter") }
      })
      .then(response => {
        this.setProperties({ chartId: null, dashboardSid: null });
        console.log(response);
      })
      .catch(error => {
        console.log(error);
      });
  },

  addGoalsFrom(chartId, dashboardSid) {
    console.log(chartId, dashboardSid);

    this.fetchChartMetrics(dashboardSid, chartId)
      .then(response => {
        let { object } = response;
        let displayIncrement = object.display_increment;

        object.rows.forEach(row => {
          this.addGoal(row.metric, displayIncrement);
        });
      })
      .catch(error => {
        console.log(error);
      });
  },

  deleteGoal(goalId) {
    console.log(goalId);

    let goal = this.store.peekRecord("goal", goalId);

    goal
      .destroyRecord()
      .then(() => {
        this.get("selectedItems").removeObject(goalId);
      })
      .catch(error => {
        goal.rollbackAttributes();
        console.log(error);
      });
  },

  fetchChartMetrics(dashboardSid, chartId) {
    return this.ajax.request(
      "/i2/dashboards/" + dashboardSid + "/objects/" + chartId
    );
  }
});
