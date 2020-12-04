import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { Socket } from "ember-phoenix";
import { computed, observer } from "@ember/object";
import config from "malartu-frontend/config/environment";

export default Component.extend({
  router: service(),

  user: service(),

  url: service(),

  windowView: service(),

  addingClient: false,

  darkBackground: true,

  dataCalculating: false,

  helpCenterUrl: "https://help.malartu.co/knowledge/",

  loadingInProgress: false,

  public: false,

  recalculatingProgress: 0,

  recalculatingStatus: "Initializing",

  tagName: "",

  userObserver: observer("user.user.id", function () {
    this.connect();
    let self = this;
    Mousetrap.bind("shift+s", function () {
      self.set("showShortcuts", !self.showShortcuts);
    });
  }),

  dataCalculating: computed(function () {
    return !this.recalculatingProgress == 100;
  }),

  userDisplayName: computed(
    "user.user.{firstName,lastName,email}",
    function () {
      let user = this.user.user;
      if (user.firstName && user.lastName) {
        return `${user.firstName} ${user.lastName}`;
      } else if (user.firstName && !user.lastName) {
        return user.firstName;
      } else {
        return user.email;
      }
    }
  ),

  didInsertElement() {
    let accounts = this.user.accounts;
    let selectedAccount = accounts.find((account) => {
      return account.id == this.user.clientId;
    });
    this.set("selectedAccount", selectedAccount);
  },

  actions: {
    closePopover(popover) {
      popover.close();
    },

    launch(url) {
      window.open(url);
    },

    logOut: function () {
      this.user.removeSession();
    },

    navigateTo(url) {
      window.location.href = url;
    },

    setAccountFilter: function (account, popover) {
      let filter = "client_id=" + account.id;

      this.set("selectedAccount", account);
      this.user.setAccountFilter(filter);
      popover.close();
      if (window.location.pathname.includes("/dashboards/")) {
        this.router.transitionTo("dashboard");
      } else if (this.url.pop == "goToClient") {
        this.url.setParam("pop", "goToIntegrations");
      }

      this.refreshRoute()
    },

    transitionToManageUsers() {
      // this.user.setAccountFilter(null);
      this.router.transitionTo("team");
    },

    transitionToOrganizationSettings() {
      // this.user.setAccountFilter(null);
      this.router.transitionTo("settings");
    },

    transitionToUserSettings() {
      this.router.transitionTo("user.settings");
    },

    toggleAddClient() {
      this.set("addingClient", !this.addingClient);
    },
  },

  connect: function () {
    const component = this;
    const socket = new Socket(config.APP.websockets + "/socket", {
      params: { token: this.user.user.id },
    });
    socket.connect();

    const notificationsChannel = socket.channel(
      `notifications:${this.user.user.id}`
    );
    notificationsChannel.join().receive("ok", () => {});
    notificationsChannel.on("notification", () => {
      component.user.addNotification(1);
    });
    
    const pullProgressChannel = socket.channel(
      `pull_progress:${this.user.clientId}`
    );

    pullProgressChannel.join().receive("ok", () => {
      // console.log(`subscribed to channel pull_progress:${this.user.clientId}`);
    });
    pullProgressChannel.on("progress", (payload) => {
      this.handleProgressUpdate(payload.progress);
    });
  },

  handleProgressUpdate(progress) {
    let progressInt = Math.ceil(progress);

    this.set("dataCalculating", true);
    this.set("recalculatingStatus", "Recalculating data");
    this.set("recalculatingProgress", progressInt);

    switch (progress >= 100) {
      case true:
        setTimeout(() => {
          this.completeProgress();
        }, 200);
        break;
      default:
        break;
    }
    
    // console.log("progress update: ", progressInt);
  },

  completeProgress() {
    this.set("recalculatingStatus", "Recalculation complete");

    setTimeout(() => {
      this.set("dataCalculating", false);
      this.set("recalculatingStatus", "Initializing");
    }, 800);
  },

  replaceUserLogo: function () {
    var logo = document.getElementById("userLogo");
    logo.src = "/assets/images/Malartu-U.png";
  },
});
