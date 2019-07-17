import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import AdminOnly from 'malartu-frontend/mixins/adminonly';

export default Route.extend(AdminOnly, {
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
