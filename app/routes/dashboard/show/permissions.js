import Route from '@ember/routing/route';
import { task } from "ember-concurrency";
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  model: function() { 
    let dashboardSid = this.modelFor('dashboard/show').sid
    return { 
      permissions: this.get("permissionsTask").perform(dashboardSid),
      dashboardSid: dashboardSid
    }; 
  },

  permissionsTask: task(function*(dashboardSid) {
    let permissions = yield this.store.query('permission', { dashboardSid: dashboardSid });
    return permissions;
  })
});
