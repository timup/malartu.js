import Route from "@ember/routing/route";
import notLoggedIn from "../mixins/notloggedin";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend(notLoggedIn, {

  toast: service(),

  model: function() {
    return {goals: this.get("goalsTask").perform()}
  },
  
  afterModel: function(model, transition) {
    // TODO - capture transition params from link-to routes
    //
    // var params = transition.queryParams;
    // if (params.sid && params.dashboard) {
    //   this.controllerFor("goals").addGoalsFrom(params.sid, params.dashboard);
    // }
    // if (params.from) {
    //   this.controllerFor("goals").set("from", params.from);
    // }
    // this.controllerFor("goals").set("from", 1);
  },

  goalsTask: task(function*() {
    let goals = yield this.store.findAll("goal");
    return goals;
  }).cancelOn('deactivate')
});
