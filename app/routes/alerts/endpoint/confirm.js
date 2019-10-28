import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),

  toast: service(),
  
  model: function(params) {
    return this.ajax.post(`kpi/alert_endpoints/${params.id}/confirm`).then(() => {
      return { confirmed: true, complete: true };
    }, ()=> {
      return { confirmed: false, complete: true };
    });
  }
});
