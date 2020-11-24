import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import AdminOnly from 'malartu-frontend/mixins/adminonly';

export default Route.extend(AdminOnly, {
  ajax: service(),
  queryParams: {
    filterBy: {},
    filterID: {},
  },
  model: function(p) {
    var filter = "";
    if(p.filterBy && p.filterID) {
      filter = "filter_by="+p.filterBy+"&filter_id="+p.filterID;
    }
    return this.ajax.request("/i2/admin/schedules?"+filter).then((response) => {
      return response;
    }, (e)=> {
      this.toast.toast({response: e});
      return {schedules: []};
    });
  }
});
