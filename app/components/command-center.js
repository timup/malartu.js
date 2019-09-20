import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer, set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  random: service(),
  user: service(),
  timezones: service(),
  toast: service(),
  tagName: "",
  allowed: false,
  didInsertElement: function() {
    this.fetchClients();
  },
  clientChange: observer("user.filter", function() {
    this.fetchClients();
  }),
  fetchClients: function() {
    this.get("ajax").request("/i2/clients").then((response) => {
      this.set("allowed", true);
      this.set("clients", response.clients);
      if(this.openClientID) {
        var id = this.openClientID;
        var client = this.clients.filter(function(c) {
          return c.id == id;
        })[0];
        if(client) { this.set("viewSettingFor", client); }
      }
      this.get("ajax").request("/i2/client/plans").then((response) => {
        this.set("plans", response.plans);
      }, ()=> {
      });
    }, ()=> {
    });
  },
  actions: {
    addClient: function() {
      this.set("addingClient", !this.get("addingClient"));
    },
    activate: function(client) {
      if(!confirm('Are you sure? This will affect your billing amount.')) { return true; } else{
        this.get("ajax").put("/i2/clients/"+client.id, {active: true}).then(() => {
          set(client, 'active', true);
          this.get('toast').toast({message: "Activated!"});
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }
    },
    chooseFile: function(clientID) {
      var input = document.getElementById("logo"+clientID);
      input.click();
    },
    deactivate: function(client) {
      if(!confirm('Are you sure?')) { return true; } else{
        this.get("ajax").put("/i2/clients/"+client.id, {active: false}).then(() => {
          set(client, 'active', false);
          this.get('toast').toast({message: "Deactivated"});
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }
    },
    updateClient: function(clientID, field, value) {
      var data = {};
      data[field] = value;
      this.get("ajax").put("/i2/clients/"+clientID, data).then((r) => {
        set(this.viewSettingFor, field, value);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    uploadLogo: function(client, target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);

      this.ajax.file("/i2/clients/"+client.id+"/logo", formData).then(response => {
        set(client, "logo", response.client.logo+"?"+this.get("random").hex(5));
      });
    },
    updatePlan: function(id) {
      if(!confirm('Are you sure? This will change the billing.')) { return true; } else{
        this.send("updateClient", this.viewSettingFor.id, "plan_id", Number(id));
      }
    },
    showSettings: function(client) {
      this.set("viewSettingFor", client);
      // Remove auto pop up
      if(!client) { this.set("openClientID", null); }
    },
  }
});
