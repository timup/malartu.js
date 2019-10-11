import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed, observer } from '@ember/object';

export default Controller.extend({
  ajax: service(),
  dashboards: service(),
  router: service(),
  url: service(),
  user: service(),
  limited: false,
  queryParams: ['clientID', 'pop'],
  integrationLimited: observer("user.account.id", "user.filter", function() {
    this.get("ajax").request("/i2/schedules").then((resp) => {
      this.set("limited", resp.limited);
    }, () => {
      this.set("limited", false);
    });
  }),
  filteredDashboards: computed(
    "dashboards.dashboards.@each",
    "searchValue",
    function() {
      let self = this;
      let dashboards = self.dashboards.shared;
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return dashboards.filter(function(dashboard) {
          return dashboard.name.toLowerCase().includes(query);
        });
      }
      return dashboards;
    }
  ),
  actions: {
    goTo() {
      if(this.user.customer.plan.client){
        this.set("clientID", this.user.account.id);
        this.user.setAccountFilter(null);
        this.router.transitionTo("/dashboard?clientID="+this.user.account.id);
      }else{
        this.router.transitionTo("settings");
      }
    },
    removePop: function() {
      this.url.removeParam("pop");
    },
    setParam: function(value) {
      this.url.setParam("pop", value);
    },
    filterDashboards(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    }
  }
});
