import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model(params) {
    return { goal: this.get("goalTask").perform(params.goal_id) };
  },

  goalTask: task(function*(id) {
    let goal = yield this.store.findRecord("goal", id);
    return goal;
  })
});
