import Service from '@ember/service';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { computed, set } from '@ember/object';

export default Service.extend({
  ajax: service(),
  random: service(),
  user: service(),
  loaded: false,
  dashboards: [],
  owned: computed('dashboards.length', 'refreshID', 'user.customer.id', function() {
    var accountID = this.get("user.customer.id");
    var userFilter = this.get("user.filter");
    return this.get("dashboards").filter(function(d) {
      return d.forecast == false && d.customer_id == accountID && userFilter == d.filter;
    });
  }),
  forecasts: computed('dashboards.length', 'refreshID', 'user.customer.id', function() {
    var accountID = this.get("user.customer.id");
    var userFilter = this.get("user.filter");
    return this.get("dashboards").filter(function(d) {
      return d.forecast == true && d.customer_id == accountID && userFilter == d.filter;
    });
  }),
  shared: computed('dashboards.length', 'refreshID', 'user.customer.id', function() {
    var accountID = this.get("user.customer.id");
    return this.get("dashboards").filter(function(d) {
      return d.customer_id != accountID;
    });
  }),
  init: function() {
    this._super();
    this.fetch();
    this._super(...arguments);
  },
  fetch: function() {
    this.get('ajax').request('/i2/dashboards').then((response) => {
      this.set("dashboards", response.dashboards);
      this.set("loaded", true);
    }, ()=> {
    });
  },
  add: function(dashboard) {
    this.set("loaded", false);
    this.get("dashboards").pushObject(dashboard);
    var service = this;
    later((function() { service.set("loaded", true); }), 200);
  },
  update: function(dashboard, params) {
    dashboard = this.get("dashboards").filter(function(d) {
      return d.sid == dashboard.sid;
    })[0];
    if(dashboard) {
      set(dashboard, "name", params.name);
    }
  },
  // Refreshes the computed dashboard properties
  // ie when session filter changes
  refresh: function () {
    this.set("refreshID", this.get("random").hex(20));
    return true;
  },
  remove: function(dashboard) {
    this.set("loaded", false);
    dashboard = this.get("dashboards").filter(function(d) {
      return d.sid == dashboard.sid;
    })[0];
    if(dashboard){
      this.get("dashboards").removeObject(dashboard);
    }
    var service = this;
    later((function() { service.set("loaded", true); }), 200);
  },
});
