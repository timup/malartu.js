import Route from "@ember/routing/route";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";
import { task } from "ember-concurrency";
import { inject as service } from "@ember/service";

export default Route.extend(NotLoggedIn, {
  ajax: service(),

  model(params) {
    return {
      workspaces: this.workspacesTask.perform(),
    };
  },

  afterModel: function () {
    // this.transitionTo("dashboard");
  },

  workspacesTask: task(function* () {
    let accounts = [];

    yield this.get("ajax")
      .request("/i2/me")
      .then((response) => {
        accounts = response.accounts;
      });

    return accounts;
  }),
});
