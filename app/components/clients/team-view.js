import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  show: false,
  didInsertElement: function() {
    console.log("HERE");
    this.get("ajax").request("/i2/clients").then((response) => {
      console.log(response);
      this.set("show", true);
      this.set("clients", response.clients);
    }, (e)=> {
      console.log(e);
    });
  },
});
