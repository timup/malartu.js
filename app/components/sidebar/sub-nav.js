import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  dashboards: service(),
  router: service(),
  user: service(),

  dataMenuOpen: false,
  settingsMenuOpen: false,

  actions: {
    createDashboard: function() {
      this.get('ajax').post('/i2/dashboards').then((response) => {
        this.get("dashboards").add(response.dashboard);
        this.get("router").transitionTo("dashboard/show", response.dashboard.sid);
      }, (error)=> {
        console.warn(error);
      });
    },
    handleDataClick() {
      this.toggleProperty("dataMenuOpen")
    },
    handleSettingsClick() {
      this.toggleProperty("settingsMenuOpen")
    }
  },
  
});
