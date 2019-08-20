import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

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
  permissionForDashboard: computed("permissions.length", "dashboard", "permission", function() {
    var userID = this.permission.for_id;
    if(this.permissions){
      return this.permissions.filter(function(p) {
        return p.for_id == userID;
      })[0];
    }
  }),
  actions: {
    setDashboardPermission: function(email, dashboard, value) {
      this.setDashboardPermission(email, dashboard, value);
    },
  }
});
