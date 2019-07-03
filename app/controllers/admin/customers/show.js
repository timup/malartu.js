import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Controller.extend({
  ajax: service(),
  user: service(),
  actions: {
    createPlan: function (index) {
      var plan = this.get("malartuPlans")[index];
      var price = document.getElementById("createPrice"+index).value;
      var trial = document.getElementById("createTrial"+index).value;
      var data = {
        plan: {
          price: price,
          trial: trial,
          name: plan.name
        }
      };
      this.get("ajax").post("/i2/admin/customers/"+this.get("model.customer.id")+"/plans", data).then((response) => {
        set(plan, "plan", response.plan);
      }, ()=> {
      });
    },
    updatePlan: function (index) {
      var plan = this.get("malartuPlans")[index];
      var price = document.getElementById("updatePrice"+index).value;
      var trial = document.getElementById("updateTrial"+index).value;
      var data = { plan: { price: price, trial: trial } };
      this.get("ajax").put("/i2/admin/customers/"+this.get("model.customer.id")+"/plans/"+plan.plan.id, data).then((response) => {
        set(plan, "plan", response.plan);
      }, ()=> {
      });
    },
    removePlan: function(id, index) {
      if(!confirm('Are you sure?')) { return true; } else{
        var plan = this.get("malartuPlans")[index];
        this.get("ajax").delete("/i2/admin/customers/"+this.get("model.customer.id")+"/plans/"+id).then(() => {
          set(plan, "plan", null);
        }, ()=> {
        });
      }
    },
    claimCustomer: function() {
      this.get("ajax").post("/i2/admin/customers/"+this.get("model.customer.id")+"/claim").then((r) => {
        window.location.reload();
      }, ()=> {
      });
    },
    showPlans: function() {
      if(this.get("showingPlans")){
        this.set("showingPlans", false);
      }else{
        this.get("ajax").request("/i2/admin/customers/"+this.get("model.customer.id")+"/plans").then((response) => {
          this.set("showingPlans", true);
          this.set("malartuPlans", response.malartu_plans);
          this.get("malartuPlans").map(function(p) {
            var clientPlan = response.plans.filter(function(cp) {
              return cp.name == p.name;
            })[0];
            if(clientPlan) {
              set(p, "plan", clientPlan);
            }
          });
        }, ()=> {
        });
      }
    },
  }
});
