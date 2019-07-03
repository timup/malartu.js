import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  queryParams: ["filter"],
  actions: {
    filterBy: function(filter) {
      var string = ""
      if(filter) { string = filter; }
      this.get("ajax").request("/i2/admin/customers?filter="+string).then((response) => {
        console.log(response);
        this.set("customers", response.customers);
      }, ()=> {
      });

    },
  }
});
