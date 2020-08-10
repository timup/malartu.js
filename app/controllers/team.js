import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { set } from "@ember/object";
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  dashboardsService: service("dashboards"),

  user: service(),

  searchValue: null,

  showingEditUserModal: false,

  invites: computed("user.account.{id,client}", function() {
    if(this.user.user && this.user.user.id){
      return this.get("invitesTask").perform();
    }else {
      return {};
    }
  }),

  invitesTask: task(function*() {
    this.store.unloadAll("invite")
    let invites = yield this.store.findAll("invite");
    let filteredInvites = invites.filter(function(invite) {
      return !invite.complete;
    });
    return filteredInvites;
  }).cancelOn("deactivate"),

  permissions: computed("user.account.{id,client}", function() {
    if(this.user.user && this.user.user.id){
      return this.get("permissionsTask").perform();
    }else {
      return {};
    }
  }),

  permissionsTask: task(function*() {
    this.store.unloadAll("permission")
    // if(this.user.account && this.user.account.client){
    //   let permissions = yield this.store.findAll("permission", { adapterOptions: { prefix: `/clients/${this.user.account.id}/` } });
    //   return permissions;
    // }else{
      let permissions = yield this.store.findAll("permission", { adapterOptions: { prefix: '/customer/' } });
      return permissions;
    // }
  }).cancelOn("deactivate"),

  filteredPermissions: computed(
    "permissions.value.@each.name",
    "searchValue",
    function() {
      if (this.searchValue) {
        let self = this;
        return self.store.peekAll("permission").filter(function(permission) {
          return (permission.name
            .toLowerCase()
            .includes(self.searchValue.toLowerCase()) ||
            permission.email
            .toLowerCase()
            .includes(self.searchValue.toLowerCase())
          );
        });
      } else {
        return this.get("permissions.value");
      }
    }
  ),

  actions: {
    addUser: function(user) {
      this.get("ajax")
        .post("/i2/customer/permissions", { email: user.email, view: "read" })
        .then(
          response => {
            var permission = response.permission;
            permission.email = user.email;
            this.get("permissions").pushObject(permission);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    closeModal() {
      this.set("showingEditUserModal", false)
      this.set("showAccountInvite", false)
    },

    editUser: function(id) {
      if (id) {
        let permission = this.store.peekRecord("permission", id);

        if (permission) {
          this.set("showingEditUserModal", true);
          this.set("editingPermission", permission);
          var current = this.get("dashboardsService")
            .get("owned")
            .mapBy("id");
          this.get("ajax")
            .request("/i2/team/" + permission.forId)
            .then(
              response => {
                var clients = response.clients;
                var account = this.user.account;
                if(account.client){
                  clients = clients.filter(function(c) {
                    return c.id == account.id;
                  });
                }
                this.set("clients", clients);
                // Filter out all dashboards with in client via
                var dashboards = response.dashboards;
                // Filter only this Customer Dashboards
                var customerId = this.get("user.customer.id");
                dashboards = dashboards.filter(function(d) {
                  return d.customer_id == customerId;
                });
                if (this.get("user.account.client")) {
                  dashboards = dashboards.filter(function(d) {
                    return current.includes(d.id);
                  });
                }
                this.set("dashboards", dashboards);
              },
              () => {}
            );
        }
      } else {
        this.set("editingPermission", null);
      }
    },

    filterPermissions(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {this.set("searchValue", query);}
        return;
      }
    },

    findUsers: function(value) {
      if (value.length > 4) {
        this.get("ajax")
          .request("/i2/users?filter=" + value)
          .then(
            response => {
              this.set("users", response.users);
            },
            () => {}
          );
      }
    },

    goToInvites: function() {
      // if(this.user.account.client) {
      //   if(this.showAccountInvite){
      //     this.user.setAccountFilter(null);
      //     this.router.transitionTo("invite");
      //     this.set("showAccountInvite", false);
      //   }else{
      //     this.set("showAccountInvite", true);
      //   }
      // }else{
        this.router.transitionTo("invite");
      // }
    },

    setClientPermission: function(email, client, view) {
      this.setPermission(
        "/i2/clients/" + client.id + "/permissions",
        email,
        client.permission,
        view,
        client
      );
    },

    setCustomerPermission: function(permission, view) {
      this.setPermission(
        "/i2/customer/permissions",
        permission.email,
        permission,
        view
      );
    },

    setDashboardPermission: function(email, dashboard, view) {
      this.setPermission(
        "/i2/dashboards/" + dashboard.sid + "/permissions",
        email,
        dashboard.permission,
        view,
        dashboard
      );
    }
  },

  setPermission: function(url, email, permission, view, object) {
    if (permission && permission.id && view == "none") {
      this.get("ajax")
        .delete(url + "/" + permission.id)
        .then(
          () => {
            if (object) {
              set(object, "permission", null);
            }
            set(permission, "id", null);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    } else if (permission && permission.id) {
      return this.get("ajax")
        .put(url + "/" + permission.id, { view: view })
        .then(
          response => {
            if (object) {
              set(object, "permission", response.permission);
            }
            set(permission, "view", response.permission.view);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    } else {
      return this.get("ajax")
        .post(url, { email: email, view: view })
        .then(
          () => {},
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    }
  }
});
