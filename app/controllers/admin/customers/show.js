import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed, set } from '@ember/object';

export default Controller.extend({
  ajax: service(),
  user: service(),
  toast: service(),
  isSupport: computed("user.user.email", function() {
    return this.get("model.customer.sales.email") == this.get("user.user.email") ||
           this.get("model.customer.support").mapBy("email").includes(this.get("user.user.email"));
  }),
  actions: {
    actAs: function() {
      this.ajax.put("/i2/admin/customers/"+this.get("model.customer.id")+"/act").then(() => {
        this.user.setAccountFilter(null);
        window.location.reload();
      }, ()=> {
      });
    },
    addSupport: function(user) {
      this.ajax.post("/i2/admin/customers/"+this.get("model.customer.id")+"/permissions", {email: user.email, view: "support"}).then(() => {
        this.get("model.customer.support").pushObject(user);
      }, ()=> {
      });
    },
    clearCache: function() {
      var id = btoa(btoa(String(this.get("model.customer.id"))));
      this.ajax.delete("/i2/cache/"+id).then(() => {
        this.toast.toast({message: "Cleared"});
      }, ()=> {
      });
    },
    updateFee() {
      var data = { customer: { support_fee: Number(this.model.customer.support_fee) } };
      this.ajax.put("/i2/admin/customers/"+this.model.customer.id, data).then(() => {
        this.toast.toast({message: "Saved"});
        window.location.reload();
      }, ()=> {
      });
    },
    claimCustomer: function() {
      this.ajax.post("/i2/admin/customers/"+this.get("model.customer.id")+"/claim").then((r) => {
        window.location.reload();
      }, ()=> {
      });
    },
    showPlans: function() {
      if(this.showingPlans){
        this.set("showingPlans", false);
      }else{
        this.ajax.request("/i2/admin/customers/"+this.get("model.customer.id")+"/plans").then((response) => {
          this.set("showingPlans", true);
          this.set("malartuPlans", response.malartu_plans);
          this.malartuPlans.map(function(p) {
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
    setCustomerActive: function(value) {
      var data = { customer: { active: value } };
      this.ajax.put("/i2/admin/customers/"+this.get("model.customer.id"), data).then(() => {
        window.location.reload();
      }, ()=> {
      });
    },
    setCustomerPlan: function(value) {
      var data = { customer: { plan_id: value } };
      this.ajax.put("/i2/admin/customers/"+this.get("model.customer.id"), data).then(() => {
        window.location.reload();
      }, ()=> {
      });
    },
  },
  setMalartuPlans: function () {
    this.ajax.request("/i2/plans").then((response) => {
      this.set("malartuPlans", response.plans);
    }, ()=> {
    });
  }
});
