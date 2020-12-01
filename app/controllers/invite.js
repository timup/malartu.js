import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Controller.extend({
  ajax: service(),

  dashboards: service(),

  user: service(),

  toast: service(),

  permissions: [],

  permissionString: computed("permissions.length", function () {
    return this.permissions.map(function (p) {
      return p.object + p.id;
    });
  }),

  actions: {
    add: function (object, id) {
      var contains = this.permissions
        .map(function (p) {
          return p.object + p.id;
        })
        .includes(object + id);
      if (contains) {
        if (object == "Customer") {
          this.set("permissions", []);
        } else {
          var permission = this.permissions.filter(function (p) {
            return p.object == object && p.id == id;
          })[0];
          this.permissions.removeObject(permission);
        }
      } else {
        this.permissions.pushObject({ id: id, object: object });
      }
    },

    invite: function () {
      var email = document.getElementById("email").value;
      if (email && email.length > 1 && this.validateEmail(email)) {
        var permissions = this.permissions.map(function (permission) {
          var field;
          if (permission.object == "Customer") {
            field = "customerLevel";
          } else if (permission.object == "Client") {
            field = "clientLevel" + permission.id;
          } else if (permission.object == "Dashboard") {
            field = "dashboardLevel" + permission.id;
          }
          return {
            object: permission.object,
            id: permission.id,
            view: document.getElementById(field).value,
          };
        });
        var data = {
          invite: {
            email: email,
            permissions: permissions,
          },
        };
        this.ajax
          .post("/i2/invites", data)
          .then(
            () => {
              this.toast.toast({ message: "Invite sent" });
              this.transitionToRoute("dashboard");
            },
            (e) => {
              this.toast.toast({ response: e });
            }
          );
      } else {
        this.toast.toast({ message: "Email must be valid" });
      }
    },

    // Prevent Propagation
    prevent: function () {},
  },

  validateEmail: function (email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  },
});
