import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';
import { task } from "ember-concurrency";

export default Controller.extend({

  ajax: service(),

  user: service(),

  addingClient: false,

  mode: "consolidate", // consolidate groupint

  actions: {
    addClient: function() {
      this.toggleProperty("addingClient");
    },

    setMode: function(mode) { this.set("mode", mode); },
  },

  clients: computed("user.filter", function() {
    return this.clientTask.perform();
  }),

  clientTask: task(function*() {
    let clients = yield this.get("ajax").request("/i2/clients").then((response) => {
      return response.clients
    }, (e)=> {
      this.get('toast').toast({response: e});
      return [];
    });
    return clients;
  })
});
