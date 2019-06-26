import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  dashboards: service(),
  router: service(),
  user: service(),
  actions: {
    createDashboard: function() {
      this.get('ajax').post('/i2/dashboards?'+this.get('user.filter')).then((response) => {
        this.get("dashboards").add(response.dashboard);
        this.get("router").transitionTo("dashboard/show", response.dashboard.sid);
      }, (error)=> {
        console.warn(error);
      });
    }
  }
});
