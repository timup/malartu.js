import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";

export default Controller.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  selectedUser: null,

  autocompleteValue: null,

  filteredUsers: computed("model.users.value.@each", "searchValue", function() {
    let self = this;
    let users;

    if (self.get("model.users.value")) {
      users = self.get("model.users.value").map(function(user) {
        return { label: user.email, value: user.email };
      });
    } else {
      users = [];
    }

    if (self.searchValue) {
      let query = self.searchValue.toLowerCase();
      return users.filter(function(user) {
        return user.label.toLowerCase().includes(query);
      });
    }

    return users;
  }),

  actions: {
    addUser() {
      const user = this.get("selectedUser");
      this.get("ajax")
        .post(
          "/i2/dashboards/" + this.get("model.dashboardSid") + "/permissions",
          {
            email: user.email,
            view: "read"
          }
        )
        .then(
          () => {
            this.get("model.permissions.value").update();
            this.get("toast").toast({ message: `${user.email} added to dashboard` });
          },
          error => {
            this.get("toast").toast({ response: error });
          }
        );
    },

    filterUsers(value) {
      this.setProperties({ 
        searchValue: value, 
        autocompleteValue: value,
        selectedUser: {email: value}
      });
    },

    selectUser(selected) {
      const users = this.get("model.users.value");
      let user = users.find(user => {
        return user.email === selected[0];
      });
      this.setProperties({ selectedUser: user, autocompleteValue: user.email });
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
