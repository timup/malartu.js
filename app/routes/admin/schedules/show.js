import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  model: function(p) {
    return this.get("ajax").request("/i2/admin/schedules/"+p.id).then((response) => {
      return response;
    }, (e)=> {
      this.get("toast").toast({response: e});
    });
  },
});
