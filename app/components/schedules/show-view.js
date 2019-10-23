import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { observer, computed } from "@ember/object";

export default Component.extend({
  ajax: service(),
  router: service(),
  url: service(),
  user: service(),
  bar: "schedule",
  loading: true,
  clientChange: observer("user.filter", "filter", function() {
    this.set('filter', null);
    this.fetchSchedule();
  }),
  integrationName: computed("schedule.integration", function() {
    if (this.schedule) {
      var split = this.schedule.integration.split("_");
      console.log(split);
      split = split.map(function(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      });
      console.log(split);
      return split.join(" ");
    } else {
      return "";
    }
  }),
  didInsertElement: function() {
    this.fetchSchedule();
  },
  excelSchedule: computed("schedule.integration", function() {
    return this.schedule && ["club_ready"].includes(this.schedule.integration);
  }),
  fetchSchedule: function() {
    this.get("ajax")
      .request("/i2/schedules/" + this.get("integration") + this.filterParam())
      .then(
        resp => {
          this.set("schedule", resp.schedule);
          this.set("limited", resp.limited);
          this.set("loading", false);
        },
        () => {}
      );
  },
  actions: {
    activate() {
      window.location = this.schedule.authentication_url;
    },
    deactivate: function() {
      if (!confirm("Are you sure?")) {
        return true;
      } else {
        this.get("ajax")
          .delete(
            "/i2/schedules/" + this.get("integration") + this.filterParam()
          )
          .then(
            resp => {
              this.set("schedule", resp.schedule);
            },
            () => {}
          );
      }
    },
    goToTemplates: function() {
      this.router.transitionTo("templates", {queryParams: {query: this.schedule.integration}});
    },
    removeParam: function(key) {
      this.url.removeParam(key);
    },
    openBar: function(bar) {
      if (this.get("bar") == bar) {
        this.set("bar", null);
      } else {
        this.set("bar", bar);
      }
    },
    updateField: function(field) {
      var data = {};
      data[field] = this.get("schedule")[field];
      this.get("ajax")
        .put(
          "/i2/schedules/" + this.get("integration") + this.filterParam(),
          data
        )
        .then(response => {}, () => {});
    },
    upgradeModal: function() {
      this.set("showUpgrade", !this.showUpgrade);
    },
    goTo: function() {
      if(this.user.customer.plan.client){
        this.user.setAccountFilter(null);
        this.router.transitionTo("/dashboard?clientID=" + this.user.account.id);
      }else{
        this.router.transitionTo("settings");
      }
    },
  },
  filterParam: function() {
    var filter = "?";
    if (this.get("filter") && this.get("filter").length > 0) {
      filter = filter + this.get("filter");
    }
    if (this.get("pop") && this.get("pop").length > 0) {
      filter = filter + "&pop=" + this.get("pop");
    }
    return filter;
  }
});
