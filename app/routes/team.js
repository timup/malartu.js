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
    return { permissions: this.get("permissionsTask").perform() }
  },

  permissionsTask: task(function*() {
    let permissions = yield this.store.findAll("permission");
    return permissions;
  }).cancelOn("deactivate"),
});
