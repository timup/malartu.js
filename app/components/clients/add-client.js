import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  toast: service(),
  didInsertElement: function() {
    this.get("ajax").request("/i2/client/plans").then((response) => {
      this.set("planID", response.plans[0].id);
      this.set("plans", response.plans);
      this.set("clientReady", false);
    }, ()=> {
    });
  },
  trialDays: computed("plans", "planID", function() {
    if(this.get("plans") && this.get("plans").length > 0){
      var id;
      if(this.get("planID")){
        id = this.get("planID");
      }else{
        id = Number(document.getElementById("newClientPlan").value);
      }
      var plan = this.get("plans").filter(function(plan) {
        return plan.id == id;
      })[0];
      return plan.trial;
    }else{
      return 0;
    }
  }),
  actions: {
    addClient: function() {
      this.addClient();
    },
    createClient: function() {
      var data = {
        name: document.getElementById("newClientName").value,
        plan_id: this.get("planID"),
      };
      var trial = document.getElementById("trialDays");
      if(trial && this.get("trialDays")) {
        data.trial = Number(trial.value);
        if(data.trial > this.get("trialDays")){
          this.get('toast').toast({message: "Trial exceeds the limit"});
        }else{
          this.get("ajax").post("/i2/clients", data).then((response) => {
            this.set("allowed", true);
            this.clients.pushObject(response.client);
            this.user.accounts.pushObject(response.client);
            this.send("addClient");
          }, (e)=> {
            this.get('toast').toast({response: e});
          });
        }
      }else{
        this.get("ajax").post("/i2/clients", data).then((response) => {
          this.set("allowed", true);
          this.clients.pushObject(response.client);
          this.user.accounts.pushObject(response.client);
          this.send("addClient");
        }, ()=> {
        });
      }
    },
    updateSelected: function (planID) {
      this.set("planID", Number(planID));
    }
  },
});
