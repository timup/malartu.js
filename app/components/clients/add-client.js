import Component from "@ember/component";
import { computed, set } from "@ember/object";
import { inject as service } from "@ember/service";

export default Component.extend({
  ajax: service(),

  user: service(),

  router: service(),

  store: service(),

  toast: service(),

  allowFree: false,

  allowInviteToggle: false,

  confirmingUpgrade: false,

  inviting: false,

  loading: false,

  showErrors: false,

  showPaidWarning: false,

  workspaceName: null,

  workspaceNameError: null,

  didInsertElement: function () {
    this.set("newClients", [{}]);
  },

  integrations: computed(function () {
    return this.store.findAll("integration");
  }),

  isValid: computed("workspaceName", function () {
    if (this.workspaceName) {
      return true;
    }
    return false;
  }),

  planName: computed(function () {
    return this.user.customer.plan.name;
  }),

  requiresUpgrade: computed("planName", "workspaceCount", function () {
    if (this.planName === "Essential" && this.workspaceCount === 1) {
      return true;
    }

    return false;
  }),

  showUpgradeWarning: computed(
    "requiresUpgrade",
    "confirmingUpgrade",
    function () {
      return this.requiresUpgrade && this.confirmingUpgrade;
    }
  ),

  trialDays: computed("plans", "planID", function () {
    if (this.get("plans") && this.get("plans").length > 0) {
      var id;
      if (this.get("planID")) {
        id = this.get("planID");
      } else {
        id = Number(document.getElementById("newClientPlan").value);
      }
      var plan = this.get("plans").filter(function (plan) {
        return plan.id == id;
      })[0];
      return plan.trial;
    } else {
      return 0;
    }
  }),

  workspaceCount: computed(function() {
    return this.user.accounts.length;
  }),

  actions: {
    addMoreClients() {
      for (var i = 0; i < 3; i++) {
        this.newClients.pushObject({});
      }
    },

    createClient: function () {
      if (!this.isValid) {
        this.send("handleFieldValidations");
        return true;
      }

      let data;
      var trial = document.getElementById("trialDays");

      if (this.inviting) {
        for (var i = 0; i < this.newClients.length; i++) {
          var client = this.newClients[i];
          var inviteData = {
            email: client.email,
            permissions: [
              {
                object: "Schedule",
                id: this.user.customer.id,
                view: client.integration,
              },
            ],
          };
          data = {
            name: client.name,
          };
          if (client.email && client.name && client.integration) {
            this.set("latest", i);
            this.inviteAndCreate(client, inviteData, data, i);
          }
        }
      } else if (trial && this.get("trialDays")) {
        data = {
          name: document.getElementById("newClientName").value,
        };
        data.trial = Number(trial.value);
        if (data.trial > this.get("trialDays")) {
          this.toast.toast({ message: "Trial exceeds the limit" });
        } else {
          this.set("loading", true);
          this.get("ajax")
            .post("/i2/clients", data)
            .then(
              (response) => {
                this.set("allowed", true);
                this.clients.pushObject(response.client);
                this.user.accounts.pushObject(response.client);
                this.addClient(response.client);
              },
              (e) => {
                this.toast.toast({ response: e });
              }
            );
        }
      } else {
        data = {
          name: this.workspaceName,
          requires_upgrade: this.requiresUpgrade
        };
        this.set("loading", true);
        this.get("ajax")
          .post("/i2/clients", data)
          .then(
            (response) => {
              this.set("allowed", true);
              this.clients.pushObject(response.client);
              this.user.accounts.pushObject(response.client);
              this.addClient(response.client);

              let queryParams;

              if (this.user.accounts.length === 1) {
                queryParams = { pop: "welcome", newCustomer: null };
              }

              let filter = "client_id=" + response.client.id;
              this.user.setAccountFilter(filter);
              this.router.transitionTo("dashboard", {
                queryParams: queryParams,
              });

              this.toast.toast({ message: "Created " + response.client.name });
            },
            (error) => {}
          );
      }
    },

    close() {
      this.onClose();
    },

    goToHelpPage() {
      window.open(
        "https://help.malartu.co/knowledge/what-are-organizations-and-workspaces",
        "_blank"
      );
    },

    handleFieldValidations() {
      if (!this.workspaceName) {
        this.set("workspaceNameError", "Workspace name is required.");
      } else {
        this.set("workspaceNameError", null);
      }
    },

    handleUpgradeWarning() {
      this.set("confirmingUpgrade", true);
    },

    handleWorkspaceNameChange(value) {
      this.set("workspaceName", value);
      this.send("handleFieldValidations");
    },

    openPricingPage() {
      window.open(
        "https://malartu.co/pricing",
        "_blank"
      );
    }
  },

  inviteAndCreate(client, invite, data, i) {
    this.get("ajax")
      .post("/i2/invites", { invite: invite })
      .then(
        (r) => {
          this.get("ajax")
            .post("/i2/clients", data)
            .then(
              (response) => {
                this.set("allowed", true);
                this.clients.pushObject(response.client);
                this.user.accounts.pushObject(response.client);
                set(client, "sent", true);
                // Close only after all are done
                if (this.latest == i) {
                  this.addClient(response.client);
                }
              },
              () => {
                this.toast.toast({
                  message: "Could not create " + client.name,
                });
              }
            );
        },
        () => {
          this.toast.toast({ message: "Could not create " + client.name });
        }
      );
  },
});
