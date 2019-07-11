import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  model: function(params) {
    return this.get("ajax").request("/i2/admin/customers/"+params.id).then((response) => {
      return response;
    }, ()=> {
    });
  },
  afterModel: function() {
    this.controllerFor("admin.customers/show").setMalartuPlans();
  },
});
