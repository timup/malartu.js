import Route from '@ember/routing/route';
import AdminOnly from 'malartu-frontend/mixins/adminonly';
import { inject as service } from '@ember/service';

export default Route.extend(AdminOnly, {
  ajax: service(),

  model: function(p) {
    return this.get("ajax").request("/i2/admin/templates").then((response) => {
      return response;
    }, (e)=> {
      this.get("toast").toast({response: e});
      return {templates: []};
    });
  }
});
