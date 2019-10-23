import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model: function(params) {
    return {
      goal: this.get("goalTask").perform(params.id),
      alerts: this.get("alertsTask").perform(params.id)
    };
  },

  goalTask: task(function*(id) {
    let goal = yield this.store.findRecord("goal", id, {include: 'alerts'});
    return goal;
  }).cancelOn("deactivate"),

  alertsTask: task(function*(goalId) {
    let alerts = yield this.store.query("alert", {goalId: goalId})
    return alerts;
  }).cancelOn("deactivate")
});
