import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  toast: service(),
  model: function() {
    return this.ajax.request("/i2/notifications").then((response) => {
      return response;
    }, (e)=> {
      this.toast.toast({response: e});
    });
  }
});
