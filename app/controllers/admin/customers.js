import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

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
    filterCustomers(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    }
  },
  filteredCustomers: computed(
    "customers.@each",
    "filter",
    "searchValue",
    function() {
      let self = this;
      let customers = self.customers;
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return customers.filter(function(customer) {
          return customer.name.toLowerCase().includes(query);
        });
      }
      return customers;
    }
  ),
  getPlans: function() {
    this.get("ajax").request("/i2/plans").then((response) => {
      this.set("plans", response.plans);
    }, ()=> {
    });
  },
});
