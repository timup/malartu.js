import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import AdminOnly from 'malartu-frontend/mixins/adminonly';

export default Route.extend(AdminOnly, {
  ajax: service(),
  model() {
    return this.get("ajax").request("/i2/admin/stats").then((r) => {
      return r;
    }, ()=> {
    });
  }
});
