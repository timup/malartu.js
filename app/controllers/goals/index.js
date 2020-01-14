import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import layout from "../../templates/goals/index";
import { A } from "@ember/array";
import { task } from "ember-concurrency";
import { computed } from '@ember/object';

const emptyGoalsImage = "/assets/images/empty-state/goals.svg";

export default Controller.extend({
  ajax: service(),

  user: service(),

  layout,

  emptyGoalsImage,

  addedMetricWarnings: null,

  queryParams: ["chartId", "dashboardSid"],

  chartId: null,

  dashboardSid: null,

  displayIncrement: null,

  selectedItems: "",

  showWarningBanner: false,

  alerts: computed("user.filter", function() {
    this.store.unloadAll("alert");
    return this.get("alertsTask").perform();
  }),
  goals: computed("user.filter", function() {
    this.store.unloadAll("goal");
    return this.get("goalsTask").perform();
  }),
  alertsTask: task(function*() {
    let alerts = yield this.store.findAll("alert");
    return alerts;
  }).cancelOn("deactivate"),

  goalsTask: task(function*() {
    let goals = yield this.store.findAll("goal");
    return goals;
  }).cancelOn("deactivate"),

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
      this.transitionToRoute("goals.show.edit", goalId);
    },

    consoleLog(args) {
      console.log(args);
    },

    hideWarningBanner() {
      this.set("showWarningBanner", false);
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
      .then(() => {
        // this.setProperties({ chartId: null, dashboardSid: null });
      })
      .catch(error => {
        console.log(error);
        // this.setProperties({ chartId: null, dashboardSid: null });
      });
  },

  addGoalsFrom(chartId, dashboardSid) {
    this.fetchChartMetrics(dashboardSid, chartId)
      .then(response => {
        let { object } = response;
        let displayIncrement = object.display_increment;

        object.rows.forEach(row => {
          if (this.validateMetric(row.metric, displayIncrement)) {
            this.addGoal(row.metric, displayIncrement);
          } else {
            this.addMetricWarning(row.metric);
          }
        });
      })
      .catch(error => {
        console.log(error);
      });

    this.setProperties({ chartId: null, dashboardSid: null });
  },

  deleteGoal(goalId) {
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

  addMetricWarning(metric) {
    let warning = `${metric.name} was not added, a goal for this metric already exists.`;

    if (this.get("addedMetricWarnings") === null) {
      this.set("addedMetricWarnings", A([warning]));
    } else {
      this.get("addedMetricWarnings").pushObject(warning);
    }
    this.set("showWarningBanner", true);
  },

  fetchChartMetrics(dashboardSid, chartId) {
    return this.ajax.request(
      "/i2/dashboards/" + dashboardSid + "/objects/" + chartId
    );
  },

  validateMetric(metric, displayIncrement) {

    const goals = this.get("goals.value");

    let goalMetricIds = goals.map(
      goal => goal.metricId
    );

    if (goalMetricIds.includes(metric.metric_id)) {
      // there is already a goal with the same metric id

      // get all goals for metric
      let goalsOnMetric = goals.filter(goal => {
        return goal.metricId === metric.metric_id;
      });

      // get all periods for goals
      let goalPeriods = goalsOnMetric.map(goal =>
        goal.displayIncrement
      )

      // is there an exisiting goal with this period
      if (goalPeriods.includes(displayIncrement)) {
        return false;
      } else {
        return true;
      }

    } else {
      return true;
    }
  }
});
