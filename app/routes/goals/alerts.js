import Route from "@ember/routing/route";
import notLoggedIn from "../../mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend(notLoggedIn, {
  toast: service(),

  model(params) {
    return {
      alerts: this.get("alertsTask").perform(params.id)
    };
  },

  alertsTask: task(function*(goalId) {
    let alerts = yield this.store.query("alert", {goalId: goalId});
    return alerts;
  })

  // model: function(params) {
  //   return {
  //     goal: this.get("goalTask").perform(params.id)
  //   };
  // },

  // goalTask: task(function*(id) {
  //   let goal = yield this.store.findRecord("goal", id);
  //   return goal;
  // }).cancelOn("deactivate");
});
