import Route from '@ember/routing/route';
import { task } from "ember-concurrency";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";

export default Route.extend(NotLoggedIn, {
  model: function() {
    let dashboardSid = this.modelFor("dashboard/show").sid;
    return {
      snapshots: this.get('snapshotsTask').perform(dashboardSid),
      dashboardSid: dashboardSid
    };
  },

  snapshotsTask: task(function*(dashboardSid) {
    let snapshots = yield this.store.query("snapshot", {
      dashboardSid: dashboardSid
    });

    return snapshots;
  })
});