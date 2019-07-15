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
      this.set("addingClient", !this.get("addingClient"));
    },
  }
});
