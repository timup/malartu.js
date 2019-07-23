import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  toast: service(),
  didInsertElement: function() {
    this.get("ajax").request("/i2/dashboards/"+this.get("dashboard.sid")+"/permissions").then((response) => {
      this.set("permissions", response.permissions);
      this.set("otherTeam", response.rest_of_team);
    }, ()=> {
    });
  },
  actions: {
    addUser: function(user) {
//       email: "test@test.com"
// for_id: 1
// id: 12
// view: "read"
      this.get("ajax").post("/i2/dashboards/"+this.get("dashboard.sid")+"/permissions", { email: user.email, view: "read" }).then((response) => {
        var permission = response.permission;
        permission.email = user.email;
        this.get("permissions").pushObject(response.permission);
      }, (e)=> {
        this.get('toast').toast({response: e});
      });
    },
    done: function() { this.sendAction("done"); },
    toggleUserSearch: function() {
      this.set("showUserSearch", !this.get("showUserSearch"));
    },
    updatePermission: function(id) {
      var select = document.getElementById("permission"+id);
      if(select) {
        this.get("ajax").put("/i2/dashboards/"+this.get("dashboard.sid")+"/permissions/"+id, { view: select.value }).then(() => {
        }, ()=> {
        });
      }
    },
  }
});
