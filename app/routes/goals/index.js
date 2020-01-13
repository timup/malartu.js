import Route from "@ember/routing/route";
import notLoggedIn from "../../mixins/notloggedin";
import { inject as service } from "@ember/service";

export default Route.extend(notLoggedIn, {
  toast: service(),

  user: service(),

  goalsLoaded: false,

  model: function() {
    return {};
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
  }
});
