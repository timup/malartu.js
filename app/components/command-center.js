import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  timezones: service(),
  toast: service(),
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
      console.log(clientID, field, value);
      var data = {};
      data[field] = value;
      this.get("ajax").put("/i2/clients/"+clientID, data).then((r) => {
        console.log(r);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    showSettings: function(client) {
      this.set("viewSettingFor", client);
    },
  }
});
