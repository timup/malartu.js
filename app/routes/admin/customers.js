import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  model: function() {
    this.controllerFor("admin/customers").send("filterBy", "mine");
    this.controllerFor("admin/customers").getPlans();
  },
});
