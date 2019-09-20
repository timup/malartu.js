import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({

  model: function() {
    return {
      permissions: this.get("permissionsTask").perform(),
      invites: this.get("invitesTask").perform()
    };
  },

  permissionsTask: task(function*() {
    let permissions = yield this.store.findAll("permission");
    return permissions;
  }).cancelOn("deactivate"),

  invitesTask: task(function*() {
    let invites = yield this.store.findAll("invite");
    let filteredInvites = invites.filter(function(invite) {
      return !invite.complete;
    });
    return filteredInvites;
  }).cancelOn("deactivate")
});
