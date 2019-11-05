import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  actions: {
    addUser: function(user) {
      this.get("ajax")
        .post("/i2/dashboards/" + this.get("dashboard.sid") + "/permissions", {
          email: user.email,
          view: "read"
        })
        .then(
          response => {
            var permission = response.permission;
            permission.email = user.email;
            this.get("permissions").pushObject(response.permission);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    done: function() {
      this.sendAction("done");
    },

    toggleUserSearch: function() {
      this.set("showUserSearch", !this.get("showUserSearch"));
    },

    updatePermission: function(id, value) {
      let self = this;
      let permission = this.store.peekRecord("permission", id);
      permission.set("view", value);
      permission
        .save({
          adapterOptions: { dashboardSid: this.get("model.dashboardSid") }
        })
        .then(function() {
          self.get("toast").toast({ message: "User permissions saved" });
        });
    }
  }
});
