import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model: function() {
    return {
      invites: this.get("invitesTask").perform()
    };
  },

  invitesTask: task(function*() {
    let invites = yield this.store.findAll("invite");
    let filteredInvites = invites.filter(function(invite) {
      return !invite.complete;
    });
    return filteredInvites;
  }).cancelOn("deactivate")
});
