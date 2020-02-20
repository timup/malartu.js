import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";

export default Route.extend(NotLoggedIn, {
  ajax: service(),

  model: function() {
    let dashboardSid = this.modelFor("dashboard/show").sid;
    return {
      dashboard: this.modelFor("dashboard/show"),
      dashboardSid: dashboardSid,
      permissions: this.get("permissionsTask").perform(dashboardSid),
      users: this.get("usersTask").perform()
    };
  },

  permissionsTask: task(function*(dashboardSid) {
    let permissions = yield this.store.query("permission", {
      dashboardSid: dashboardSid
    });
    return permissions;
  }).cancelOn("deactivate"),

  usersTask: task(function*() {
    let users = yield this.get("ajax")
      .request("/i2/users")
      .then(
        response => {
          return response.users;
        },
        () => {
          return [];
        }
      );
    return users;
  }).cancelOn("deactivate"),

  deactivate() {
    this.controller.setProperties({
      selectedUser: null,
      autocompleteValue: null
    });
  }
});
