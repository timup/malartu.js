import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  
  model: function() {
    return this.ajax.request("/i2/customer/cost").then((response) => {
      return response;
    }, ()=> {
    });
  },
});
