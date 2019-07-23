import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  dashboards: service(),
  user: service(),
  permissions: [],
  actions: {
    add: function(object, id) {
      var contains = this.get("permissions").map(function(p) {
        return p.object+p.id;
      }).includes(object+id);
      console.log(object, id);
      if(contains){
        if(object == "Customer") {
          this.set("permissions", []);
        }else{
          var permission = this.get("permissions").filter(function(p) {
            return p.object == object && p.id == id;
          })[0];
          this.get("permissions").removeObject(permission);
        }
      }else{
        this.get("permissions").pushObject({id: id, object: object});
      }
    },
    invite: function() {
      var permissions = this.get("permissions").map(function(permission) {
        var field;
        if(permission.object == "Customer"){
          field = "customerLevel";
        }else if(permission.object == "Client"){
          field = "clientLevel"+permission.id;
        }else if(permission.object == "Dashboard"){
          field = "dashboardLevel"+permission.id;
        }
        return {object: permission.object, id: permission.id, view: document.getElementById(field).value};
      });
      var data = {
        invite: {
          email: document.getElementById("email").value,
          permissions: permissions
        }
      };
      this.get("ajax").post("/i2/invites", data).then(() => {
        // TODO: toast
        this.transitionToRoute("dashboard");
      }, ()=> {
      });
    },
    // Prevent Propagation
    prevent: function() { },
  }
});
