import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { later } from "@ember/runloop";
import { computed } from "@ember/object";
import { task } from "ember-concurrency";

export default Component.extend({
  ajax: service(),

  router: service(),

  toast: service(),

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

  advisorPlan: computed("plans.isSuccessful", function() {
    if (this.plans.isSuccessful) {
      return this.plans.value.filter(function(p) {
        return p.name == "Advisor";
      })[0];
    }
  }),

  plans: computed(function() {
    return this.plansTask.perform();
  }),

  plansTask: task(function *() {
    return yield this.get("ajax").request("/i2/plans").then((r) => {
      return r.plans;
    }, ()=> {
      return {};
    });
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
      if(e.target.tagName != "INPUT" && !e.target.isContentEditable && e.target.tagName != "TEXTAREA") {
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

  filteredAccounts: computed("user.accounts.length", "searchValue", function() {
    let self = this;
    let all = [Object.assign({at: 0}, this.user.customer)];
    self.user.accounts.map(function(a, i) {
      let b = Object.assign({at: i, filter: "client_id="+a.id}, a);
      all.pushObject(b);
    });

    if (self.searchValue) {
      let query = self.searchValue.toLowerCase();
      return all.filter(function(account) {
        return account.name.toLowerCase().includes(query);
      })
    }
    return all;
  }),

  actions: {
    filterWorkspaces(query) {
      this.set("searchValue", query)
    },

    setAccountFilter: function(filter) {
      this.set("searchWorkspaces", false);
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
    },

    toggleAddClient() {
      this.set("addingClient", !this.addingClient);
    },

    updateTo() {
      let planId = this.advisorPlan.id;
      this.set("updateLoading", true);
      this.get("ajax").put("/i2/customer", {plan_id: planId}).then((r) => {
        this.set("updateLoading", false);
        if(r.customer.active){
          this.toast.toast({message: "Updated to workspaces!"});
          this.user.setUser();
          this.set("addingClient", false);
          this.router.transitionTo("dashboard")
        }else{
          this.set("addingClient", false);
          this.router.transitionTo('plan');
        }
      }, (e)=> {
        this.set("updateLoading", false);
        this.get("toast").toast({response: e});
      });
    }
  },
});
