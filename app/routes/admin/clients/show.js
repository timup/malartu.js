import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import AdminOnly from 'malartu-frontend/mixins/adminonly';

export default Route.extend(AdminOnly, {
  ajax: service(),
  model: function(params) {
    return this.get("ajax").request("/i2/admin/clients/"+params.id).then((response) => {
      return response;
    }, ()=> {
    });
  },
});
