import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  didInsertElement: function() {
    this.clients();
    this.plans();
  },
  clients: function() {
    this.get("ajax").request("/i2/clients").then((response) => {
      this.set("clients", response.clients);
    }, ()=> {
    });
  },
  plans: function() {
    this.get("ajax").request("/i2/client/plans").then((response) => {
      this.set("plans", response.plans);
    }, ()=> {
    });
  },
});
