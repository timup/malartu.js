import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  tagName: "",
  allowed: false,
  didInsertElement: function() {
    this.clients();
  },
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
      var data = {
        name: document.getElementById("newClientName").value,
        plan_id: Number(document.getElementById("newClientPlan").value)
      };
      this.get("ajax").post("/i2/clients", data).then((response) => {
        this.set("allowed", true);
        this.get("clients").pushObject(response.client);
        this.send("addClient");
      }, ()=> {
      });
    },
  },
});
