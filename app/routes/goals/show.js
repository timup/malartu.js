import Route from "@ember/routing/route";
import { task } from "ember-concurrency";
import { inject as service } from "@ember/service";

export default Route.extend({

  ajax: service(),

  model(params) {
    return { 
      goal: this.get("goalTask").perform(params.goal_id),
      alerts: this.get("alertsTask").perform(params.goal_id),
      previousValue: this.get("previousValueTask").perform(params.goal_id)
    };
  },

  alertsTask: task(function*(goalId) {
    let alerts = yield this.store.query("alert", {goalId: goalId});
    return alerts;
  }),

  goalTask: task(function*(id) {
    let goal = yield this.store.findRecord("goal", id);
    return goal;
  }),

  previousValueTask: task(function*(id) {
    let previousValue;
    yield this.ajax
      .request(`/i2/goals/${id}/data`)
      .then(response => {
        previousValue = response.value;
      });
    return previousValue;
  }).cancelOn("deactivate"),
});
