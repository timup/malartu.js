import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { set } from "@ember/object";

export default Controller.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  dashboardsService: service("dashboards"),

  user: service(),

  searchValue: null,

  showingEditUserModal: false,

  filteredPermissions: computed(
    "model.permissions.value.@each.name",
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
        return this.get("model.permissions.value");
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
            this.get("model.permissions").pushObject(permission);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    closeModal() {
      this.set("showingEditUserModal", false)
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
                this.set("clients", response.clients);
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
      this.router.transitionTo("invite");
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
