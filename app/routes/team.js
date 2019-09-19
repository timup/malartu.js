import Route from '@ember/routing/route';
// import { inject as service } from '@ember/service';
import { task } from "ember-concurrency";

export default Route.extend({

  // ajax: service(),

  model: function() {
    // return this.get("ajax").request("/i2/customer/permissions").then((response) => {
    //   console.log(response)
    //   return response;
    // }, ()=> {
    // });
    return { 
      permissions: this.get("permissionsTask").perform(),
      invites: this.get("invitesTask").perform()
    }
  },

  permissionsTask: task(function*() {
    let permissions = yield this.store.findAll("permission");
    return permissions;
  }).cancelOn("deactivate"),

  invitesTask: task(function*() {
    let invites = yield this.store.findAll("invite");
    return invites;
  }).cancelOn("deactivate")
});
