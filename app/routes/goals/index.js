import Route from "@ember/routing/route";
import notLoggedIn from "../../mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend(notLoggedIn, {
  toast: service(),

  user: service(),

  goalsLoaded: false,

  model: function() {
    return {
      alerts: this.get("alertsTask").perform(),
      goals: this.get("goalsTask").perform(),
    }
  },

  afterModel: function(model, transition) {
    let { chartId, dashboardSid } = transition.to.queryParams;

    if (chartId && dashboardSid) {
      this.controllerFor("goals.index").addGoalsFrom(chartId, dashboardSid);
    }
  },

  resetController(controller, isExiting) {
    if (isExiting) {
      controller.setProperties({ 
        dashboardSid: null, 
        chartId: null,
        displayIncrement: null,
        addedMetricWarnings: null,
        showWarningBanner: false
      });
    }
  },

  alertsTask: task(function*() {
    let alerts = yield this.store.findAll("alert");
    return alerts;
  }).cancelOn("deactivate"),

  goalsTask: task(function*() {
    let goals = yield this.store.findAll("goal");
    return goals;
  }).cancelOn("deactivate")
});
