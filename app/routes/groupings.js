import Route from "@ember/routing/route";
import { task } from "ember-concurrency";
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  model() {
    return {
      groupings: this.get("groupingsTask").perform()
    };
  },

  groupingsTask: task(function*() {
    let groupings = yield this.store.findAll("grouping");

    return groupings;
  }).cancelOn("deactivate")
});
