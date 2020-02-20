import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";
import { task, timeout } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  autocompleteValue: null,

  searchFilterUsers: task(function *() {
    yield timeout(800);
    this.get('filteredUsersTask').perform();
  }).restartable(),
  filteredUsersTask: task(function*() {
    return yield this.get("ajax").request("/i2/users?filter="+(this.searchValue || "").toLowerCase())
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

  pendingInvites: computed("model.dashboard.dashboard.value.id", function() {
    if(this.model.dashboard.dashboard && this.model.dashboard.dashboard.value && this.model.dashboard.dashboard.value.id) {
      return this.pendingInvitesTask.perform(this.model.dashboard.dashboard.value.id);
    }else{
      return [];
    }
  }),
  pendingInvitesTask: task(function*(id) {
    return yield this.get("ajax").request("/i2/invites?only=dashboard&dashboard_id="+id).then((response) => {
      return response.invites;
    }, ()=> {
      return [];
    });
  }),

  actions: {
    addUser() {
      let user = this.filteredUsers[0];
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

    inviteUser() {
      let email = this.searchValue;
      let data = {
        email: email,
        permissions: [
          {
            id: this.model.dashboard.dashboard.value.id,
            object: "Dashboard",
            view: "read"
          }
        ]
      };

      this.get("ajax").post("/i2/invites", {invite: data}).then((r) => {
        this.toast.toast({message: "We sent your invite to "+email});
        this.pendingInvites.value.unshiftObject(r.invite)
      }, (e)=> {
        this.toast.toast({response: e});
      });
    },

    filterUsers(value) {
      this.setProperties({
        searchValue: value,
        autocompleteValue: value
      });
      this.searchFilterUsers.perform();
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
