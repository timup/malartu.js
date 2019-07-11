import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  queryParams: ["filter"],
  actions: {
    createCustomer: function() {
      var data = {
        name: document.getElementById("customerName").value,
        plan_id: document.getElementById("planID").value,
      };
      this.get("ajax").post("/i2/admin/customers", data).then(() => {
        this.send('filterBy', null);
      }, ()=> {
      });
    },
    filterBy: function(filter) {
      var string = ""
      if(filter) { string = filter; }
      this.get("ajax").request("/i2/admin/customers?filter="+string).then((response) => {
        this.set("customers", response.customers);
      }, ()=> {
      });
    },
  },
  getPlans: function() {
    this.get("ajax").request("/i2/plans").then((response) => {
      this.set("plans", response.plans);
    }, ()=> {
    });
  },
});
