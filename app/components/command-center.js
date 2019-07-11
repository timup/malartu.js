import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';
export default Component.extend({
  ajax: service(),
  user: service(),
  tagName: "",
  allowed: false,
  didInsertElement: function() {
    this.clients();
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
  clients: function() {
    this.get("ajax").request("/i2/clients").then((response) => {
      this.set("allowed", true);
      this.set("clients", response.clients);
    }, ()=> {
    });
  },
  actions: {
    addClient: function() {
      if(this.get("addingClient")){
        this.set("addingClient", false);
      }else{
        this.get("ajax").request("/i2/client/plans").then((response) => {
          this.set("plans", response.plans);
          this.set("clientReady", false);
        }, ()=> {
        });
        this.set("addingClient", true);
      }
    },
    createClient: function() {
      console.log(this.get("trialDays"));
      var data = {
        name: document.getElementById("newClientName").value,
        plan_id: Number(document.getElementById("newClientPlan").value),
      };
      var trial = document.getElementById("trialDays");
      if(trial && this.get("trialDays")) {
        data.trial = Number(trial.value);
        if(data.trial > this.get("trialDays")){
          // TODO: toast
        }else{
          this.get("ajax").post("/i2/clients", data).then((response) => {
            this.set("allowed", true);
            this.get("clients").pushObject(response.client);
            this.send("addClient");
          }, ()=> {
          });
        }
      }else{
        this.get("ajax").post("/i2/clients", data).then((response) => {
          this.set("allowed", true);
          this.get("clients").pushObject(response.client);
          this.send("addClient");
        }, ()=> {
        });
      }

    },
    updateSelected: function (planID) {
      this.set("planID", planID);
    }
  },
});
