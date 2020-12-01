import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  model: function(p) {
    return this.ajax.request("/i2/admin/schedules/"+p.id).then((response) => {
      return response;
    }, (e)=> {
      this.toast.toast({response: e});
    });
  },
});
