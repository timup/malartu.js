import Route from "@ember/routing/route";
import { observer } from "@ember/object";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  user: service(),

  // eslint-disable-next-line ember/no-observers
  workspaceObserver: observer("user.filter", function() {
    this.store.unloadAll("grouping");
    this.refresh();
  }),

  model() {
    return {
      groupings: this.get("groupingsTask").perform()
    };
  },

  beforeModel() {
    this.store.unloadAll("grouping");
  },

  groupingsTask: task(function*() {
    let groupings = yield this.store.findAll("grouping", {
      adapterOptions: {
        clientId: this.get("user.clientId")
      }
    });

    return groupings;
  }).cancelOn("deactivate")
});
