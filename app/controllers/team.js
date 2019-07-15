import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Controller.extend({
  ajax: service(),
  user: service(),
  actions: {
    addUser: function(user) {
      var view = document.getElementById("userView"+user.id).value;
      this.get("ajax").post("/i2/customer/permissions", {email: user.email, view: view}).then((response) => {
        this.get("model.permissions").pushObject({email: user.email, view: response.permission.view});
      }, ()=> {
      });
    },
    editUser: function(permission) {
      this.set("editingPermission", permission);
      if(permission) {
        this.get("ajax").request("/i2/team/"+permission.for_id).then((response) => {
          this.set("clients", response.clients);
          this.set("dashboards", response.dashboards);
        }, ()=> {
        });
      }
    },
    findUsers: function(value) {
      if(value.length > 4) {
        this.get("ajax").request("/i2/users?filter="+value).then((response) => {
          this.set("users", response.users);
        }, ()=> {
        });
      }
    },
    setClientPermission: function(email, client, view) {
      this.setPermission("/i2/clients/"+client.id+"/permissions", email, client.permission, view, client);
    },
    setCustomerPermission: function(permission, view) {
      this.setPermission("/i2/customer/permissions", permission.email, permission, view);
    },
    setDashboardPermission: function(email, dashboard, view) {
      this.setPermission("/i2/dashboards/"+dashboard.sid+"/permissions", email, dashboard.permission, view, dashboard);
    },
  },
  setPermission: function(url, email, permission, view, object) {
    if(permission && permission.id && view == "none") {
      this.get("ajax").delete(url+"/"+permission.id).then(() => {
        if(object) { set(object, "permission", null); }
        set(permission, "id", null);
      }, ()=> {
      });
    }else if(permission && permission.id) {
      return this.get("ajax").put(url+"/"+permission.id, {view: view}).then((response) => {
        if(object) { set(object, "permission", response.permission); }
        set(permission, "view", response.permission.view);
      }, ()=> {
      });
    }else{
      return this.get("ajax").post(url, {email: email, view: view}).then((response) => {
        if(object) { set(object, "permission", response.permission); }
        set(permission, "view", response.permission.view);
      }, ()=> {
      });
    }
  },

});
