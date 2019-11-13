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
    var component = this;
    document.addEventListener('keydown', function(e) {
      if (e.key == "Shift") { component.set("shifting", true); }
    });

    document.addEventListener('keyup', function(e) {
      if(e.target.tagName != "INPUT") {
        var numbers = [48, 49, 50, 51, 52, 53, 54, 55, 56, 57];
        if (e.key == "Shift") { component.set("shifting", false); }
        else if(component.shifting && numbers.includes(e.keyCode)) {
          var index = numbers.indexOf(e.keyCode);
          if(index == 0) {
            component.send("setAccountFilter", null);
          }else{
            var account = component.get("user.accounts")[index - 1];
            if(account) {
              component.send("setAccountFilter", "client_id="+account.id);
            }
          }
        }
      }
    });
  },
  actions: {
    setAccountFilter: function(filter) {
      this.get("user").setAccountFilter(filter);
      if(window.location.pathname.includes('/dashboards/')){
        this.router.transitionTo('dashboard');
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
