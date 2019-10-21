import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model: function(params) {
    return {
      goal: this.get("goalTask").perform(params.id)
    };
  },

  goalTask: task(function*(id) {
    let goal = yield this.store.findRecord("goal", id);
    return goal;
  }).cancelOn("deactivate")
});
