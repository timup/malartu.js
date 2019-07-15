import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import AdminOnly from 'malartu-frontend/mixins/adminonly';

export default Route.extend(AdminOnly, {
  ajax: service(),
  model: function() {
    this.controllerFor("admin/customers").send("filterBy", "mine");
    this.controllerFor("admin/customers").getPlans();
  },
});
