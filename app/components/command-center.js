import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, set } from "@ember/object";

export default Component.extend({
  ajax: service(),

  random: service(),

  user: service(),

  timezones: service(),

  toast: service(),

  tagName: "",

  allowed: false,

  cacheDeleteLoading: false,

  /**
   * workspaces available to the organization
   * @property availableWorkspaces
   * @private
   * @type {Array}
   */
  availableWorkspaces: computed("viewSettingFor", function () {
    let workspaces = this.clients
      .filter((client) => {
        return client.id != this.viewSettingFor.id;
      })
      .map((client) => {
        return { label: client.name, value: `client_id=${client.id}` };
      });

    return [{ label: "None", value: null }, ...workspaces];
  }).readOnly(),

  /**
   * timezones available to the workspace
   * @property timezoneOptions
   * @private
   * @type {Array}
   */
  timezoneOptions: computed(function () {
    return this.timezones.all.map((timezone) => {
      return {label: timezone, value: timezone}
    });
  }).readOnly(),

  /**
   * week options available to the workspace
   * @property weekOptions
   * @private
   * @type {Array}
   */
  weekOptions: computed(function () {
    return [
      {label: "Monday to Sunday", value: 0},
      {label: "Sunday to Saturday", value: 1},
      {label: "Saturday to Friday", value: 2},
    ]
  }).readOnly(),

  didInsertElement() {
    if (this.openClientID) {
      var id = this.openClientID;
      var client = this.clients.filter(function (c) {
        return c.id == id;
      })[0];
      if (client) {
        this.showSettings(client);
      }
    }
  },

  actions: {
    addClient: function () {
      this.set("addingClient", !this.get("addingClient"));
    },

    activate: function (client) {
      if (!confirm("Are you sure? This will affect your billing amount.")) {
        return true;
      } else {
        this.get("ajax")
          .put("/i2/clients/" + client.id, { active: true })
          .then(
            () => {
              set(client, "active", true);
              this.get("toast").toast({ message: "Activated!" });
            },
            (e) => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    },

    clearCache: function (client) {
      this.set("cacheDeleteLoading", true);

      this.get("ajax")
        .delete("/i2/results/" + client.id)
        .then(
          () => {
            this.set("cacheDeleteLoading", false);
            this.get("toast").toast({
              message: `Cleared cache for ${client.name}`,
            });
          },
          () => {}
        );
    },

    chooseFile: function (clientID) {
      var input = document.getElementById("logo" + clientID);
      input.click();
    },

    deactivate: function (client) {
      if (!confirm("Are you sure?")) {
        return true;
      } else {
        this.get("ajax")
          .put("/i2/clients/" + client.id, { active: false })
          .then(
            () => {
              set(client, "active", false);
              this.get("toast").toast({ message: "Deactivated" });
            },
            (e) => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    },

    saveClient: function () {
      var data = {};
      if (this.updates.name) {
        data.name = this.updates.name;
      }
      if (this.updates.timezone) {
        data.timezone = this.updates.timezone;
      }
      if (this.updates.week) {
        data.week = this.updates.week;
      }
      if (this.updates.plan_id) {
        data.plan_id = Number(this.updates.plan_id);
      }
      if (this.updates.filter) {
        if (this.updates.filter == "None") {
          data.filter = "";
        } else {
          data.filter = this.updates.filter;
        }
      }
      this.set("savingClient", true);
      this.get("ajax")
        .put("/i2/clients/" + this.viewSettingFor.id, data)
        .then(
          (r) => {
            set(this.viewSettingFor, "name", r.client.name);
            set(this.viewSettingFor, "timezone", r.client.timezone);
            set(this.viewSettingFor, "week", r.client.week);
            set(this.viewSettingFor, "plan_id", r.client.plan_id);
            set(this.viewSettingFor, "filter", r.client.filter);
            this.set("savingClient", false);
            this.showSettings(null);
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    updateClient: function (clientID, field, value) {
      if (field == "filter") {
        set(this.viewSettingFor, "filter", value);
      }
      set(this.updates, field, value);
    },

    uploadLogo: function (client, target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);

      this.ajax
        .file("/i2/clients/" + client.id + "/logo", formData)
        .then((response) => {
          set(
            client,
            "logo",
            response.client.logo + "?" + this.get("random").hex(5)
          );
        });
    },

    showSettings: function (client) {
      this.showSettings(client);
    },
  },

  showSettings(client) {
    this.set("updates", {});
    this.set("viewSettingFor", client);
    // Remove auto pop up
    if (!client) {
      this.set("openClientID", null);
    }
  },
});
