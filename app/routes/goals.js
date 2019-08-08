import Route from "@ember/routing/route";
import notLoggedIn from "../mixins/notloggedin";
import { inject as service } from "@ember/service";

export default Route.extend(notLoggedIn, {
  ajax: service(),
  toast: service(),
  model: function() {
    return this.store.findAll("goal");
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
  }
});
