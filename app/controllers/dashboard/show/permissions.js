import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";
import { task, timeout } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  selectedUser: null,

  autocompleteValue: null,

  searchFilterUsers: task(function *() {
    yield timeout(800);
    this.get('filteredUsersTask').perform();
  }).restartable(),
  filteredUsersTask: task(function*() {
    return yield this.get("ajax").request("/i2/users?filter="+this.searchValue)
      .then(
        response => {
          this.set("searchedUsers", response.users);
          return response.users;
        },
        () => {
          return [];
        }
      );
  }).keepLatest(),

  filteredUsers: computed("model.users.value.@each", "searchValue", "searchedUsers.@each", function() {
    let self = this;
    let users = [];

    if (self.get("model.users.value")) {
      users = self.get("model.users.value").map(function(user) {
        return { label: user.email, value: user.email };
      });
    }

    if (this.searchedUsers && this.searchedUsers.length > 0) {
      users = users.concat(
        this.searchedUsers.map(function(user) {
          return { label: user.email, value: user.email };
        })
      );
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
            email: user.value,
            view: "read"
          }
        )
        .then(
          () => {
            this.get("model.permissions.value").update();
            this.get("toast").toast({ message: `${user.value} added to dashboard` });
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
      this.searchFilterUsers.perform();
    },

    selectUser(selected) {
      const users = this.filteredUsers;
      console.log(selected);
      let user = users.find(user => {
        return user.value === selected[0];
      });
      this.setProperties({ selectedUser: user, autocompleteValue: user.value });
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
