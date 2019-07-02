import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  didInsertElement: function() {
    this.get("ajax").request("/i2/dashboards/"+this.get("dashboard.sid")+"/snapshots").then((response) => {
      this.set("snapshots", response.snapshots);
    }, ()=> {
    });
  },
  actions: {
    done: function() { this.sendAction("done"); },
  }
});
