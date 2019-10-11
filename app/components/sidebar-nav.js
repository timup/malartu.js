import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { later } from "@ember/runloop";
import { computed } from "@ember/object";

export default Component.extend({
  router: service(),
  url: service(),
  user: service(),

  windowView: service(),

  classNames: ["Malartu-SideNav"],

  classNameBindings: [
    "sideNavOpen:Malartu-SideNav--open",
    "sideNavOpen::Malartu-SideNav--closed",
    "sideSubNavOpen:Malartu-SideSubNav--open",
    "sideSubNavOpen::Malartu-SideSubNav--closed",
  ],

  sideNavOpen: computed("sideNav", function() {
    return this.sideNav === "open" ? true : false;
  }),
  sideSubNavOpen: computed("windowView.sidebarSubNav", function() {
    return this.windowView.sidebarSubNav === "open" ? true : false;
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
      if(window.location.pathname.includes('/dashboards/')){
        window.location = '/dashboard';
      }else if(this.url.pop == "goToClient") {
        this.url.setParam("pop", "goToIntegrations");
      }
    },
    setPop: function(value) {
      this.url.setParam("pop", value);
    },
    stop: function() { },
    toggleMobileNav() {
      if (this.sideNavOpen) {
        this.windowView.close("sidebarNav");
      } else {
        this.windowView.open("sidebarNav");
      }
    }
  },
});
