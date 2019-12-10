import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  store: service(),
  toast: service(),
  inviting: true,
  allowFree: false,
  allowInviteToggle: true,
  showPaidWarning: true,
  didInsertElement: function() {
    this.get("ajax").request("/i2/client/plans").then((response) => {
      var plans = response.plans;
      if(!this.allowFree) {
        plans = response.plans.filter(function(p) {
          return p.price > 0;
        });
      }
      this.set("planID", plans[0].id);
      this.set("plans", plans);
      this.set("freePlan", response.plans.filter(function(p) {
        return p.price == 0;
      })[0]);
      this.set("clientReady", false);
      this.set("newClients", [{}]);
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
  integrations: computed(function() {
    return this.store.findAll("integration");
  }),
  inviteAndCreate(client, invite, data, i) {
    this.get("ajax").post("/i2/invites", {invite: invite}).then((r) => {
      console.log(data);
      this.get("ajax").post("/i2/clients", data).then((response) => {
        this.set("allowed", true);
        this.clients.pushObject(response.client);
        console.log(this.user.accounts);
        this.user.accounts.pushObject(response.client);
        set(client, "sent", true);
        // Close only after all are done
        if(this.latest == i) { this.addClient(response.client); }
      }, ()=> {
        this.toast.toast({message: "Could not create "+ client.name});
      });
    }, ()=> {
      this.toast.toast({message: "Could not create "+ client.name});
    });
  },
  actions: {
    addMoreClients() {
      for (var i = 0; i < 3; i++) {
        this.newClients.pushObject({});
      }
    },
    createClient: function() {
      var data;
      var trial = document.getElementById("trialDays");
      if(this.inviting) {
        console.log(this.newClients);
        for (var i = 0; i < this.newClients.length; i++) {
          var client = this.newClients[i];
          var inviteData = {
            email: client.email,
            permissions: [
              {object: "Schedule", id: this.user.customer.id, view: client.integration}
            ]
          };
          data = {
            name: client.name,
            plan_id: this.freePlan.id,
          };
          if(client.email && client.name && client.integration){
            this.set("latest", i);
            this.inviteAndCreate(client, inviteData, data, i);
          }
        }

      }else if(trial && this.get("trialDays")) {
        data = {
          name: document.getElementById("newClientName").value,
          plan_id: this.get("planID"),
        };
        data.trial = Number(trial.value);
        if(data.trial > this.get("trialDays")){
          this.toast.toast({message: "Trial exceeds the limit"});
        }else{
          this.get("ajax").post("/i2/clients", data).then((response) => {
            this.set("allowed", true);
            this.clients.pushObject(response.client);
            this.user.accounts.pushObject(response.client);
            this.addClient(response.client);
          }, (e)=> {
            this.toast.toast({response: e});
          });
        }
      }else{
        data = {
          name: document.getElementById("newClientName").value,
          plan_id: this.get("planID"),
        };
        this.get("ajax").post("/i2/clients", data).then((response) => {
          this.set("allowed", true);
          this.clients.pushObject(response.client);
          this.user.accounts.pushObject(response.client);
          this.addClient(response.client);
        }, ()=> {
        });
      }
    },
    close() {
      this.onClose();
    },
    updateSelected: function (planID) {
      this.set("planID", Number(planID));
    }
  },
});
