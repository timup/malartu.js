import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  didInsertElement: function() {
    this.get("ajax").request("/i2/dashboards/"+this.get("dashboard.sid")+"/permissions").then((response) => {
      this.set("permissions", response.permissions);
      this.set("otherTeam", response.rest_of_team);
      console.log(response);
    }, ()=> {
    });
  },
  actions: {
    done: function() {
      this.sendAction("done");
    },
    updatePermission: function(id) {
      var select = document.getElementById("permission"+id);
      if(select) {
        this.get("ajax").put("/i2/dashboards/"+this.get("dashboard.sid")+"/permissions/"+id, { view: select.view}).then(() => {
        }, ()=> {
        });
      }
    },
  }
});
