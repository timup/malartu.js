import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { later } from "@ember/runloop";
import { computed } from "@ember/object";

export default Component.extend({
  user: service(),

  windowView: service(),

  classNames: ["Malartu-SideNav"],

  classNameBindings: [
    "sideNavOpen:Malartu-SideNav--open",
    "sideNavOpen::Malartu-SideNav--closed"
  ],

  sideNavOpen: computed("sideNav", function() {
    return this.sideNav === "open" ? true : false;
  }),

  didInsertElement: function() {
    var sideBar = this;
    later(function() {
      sideBar.keyBindings();
    }, 2000);
  },
  keyBindings: function() {
    // for (var i = 0; i < this.get("user.account.accounts").length; i++) {
    //   // TODO: Keyshortcuts
    // }
  },
  actions: {
    setAccountFilter: function(filter) {
      this.get("user").setAccountFilter(filter);
      if (window.location.pathname.includes("/dashboards/")) {
        window.location = "/dashboard";
      }
    },
    toggleMobileNav() {
      if (this.sideNavOpen) {
        this.windowView.close("sidebarNav");
      } else {
        this.windowView.open("sidebarNav");
      }
    }
  }
});
