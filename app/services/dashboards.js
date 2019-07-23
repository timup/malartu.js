import Service from '@ember/service';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { computed, set } from '@ember/object';

export default Service.extend({
  ajax: service(),
  user: service(),
  loaded: false,
  dashboards: [],
  owned: computed('dashboards.length', function() {
    var accountID = this.get("user.customer.id");
    return this.get("dashboards").filter(function(d) {
      return d.customer_id == accountID;
    });
  }),
  shared: computed('dashboards.length', function() {
    var accountID = this.get("user.customer.id");
    return this.get("dashboards").filter(function(d) {
      console.log(d.customer_id, accountID);
      return d.customer_id != accountID;
    });
  }),
  init: function() {
    this._super();
    this.fetch();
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
