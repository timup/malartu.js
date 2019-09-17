import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  model: function() {
    return this.get("ajax").request("/i2/customer/permissions").then((response) => {
      console.log(response)
      return response;
    }, ()=> {
    });
  }
});
