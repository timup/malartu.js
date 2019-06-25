import Service from '@ember/service';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { set } from '@ember/object';

export default Service.extend({
  ajax: service(),
  loaded: false,
  dashboards: [],
  init: function() {
    console.log('dashboards init');
    this.get('ajax').request('/i2/dashboards').then((response) => {
      this.set("dashboards", response.dashboards);
      console.log(response.dashboards);
      this.set("loaded", true);
    }, (error)=> {
      console.warn(error);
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
});
