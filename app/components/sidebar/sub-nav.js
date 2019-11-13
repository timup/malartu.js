import Component from "@ember/component";
import { inject as service } from "@ember/service";

export default Component.extend({
  ajax: service(),
  dashboards: service(),
  router: service(),
  url: service(),
  user: service(),

  dataMenuOpen: false,
  settingsMenuOpen: false,
  templatesMenuOpen: false,

  actions: {
    createDashboard: function() {
      this.get("ajax")
        .post("/i2/dashboards")
        .then(
          response => {
            this.get("dashboards").add(response.dashboard);
            this.get("router").transitionTo(
              "dashboard/show",
              response.dashboard.sid
            );
          },
          error => {
            console.warn(error);
          }
        );
    },
    handleDataClick(event) {
      this.rotateIcon(event.target);
      this.toggleProperty("dataMenuOpen");
    },
    handleMetricsClick(event) {
      this.rotateIcon(event.target);
      this.toggleProperty("metricMenuOpen");
    },
    handleSettingsClick(event) {
      this.rotateIcon(event.target);
      this.toggleProperty("settingsMenuOpen");
    },
    handleTemplatesClick(event) {
      this.rotateIcon(event.target);
      this.toggleProperty("templatesMenuOpen");
    }
  },
  rotateIcon(target) {
    let icon = target.parentElement.querySelector("svg.rotatable");
    icon.classList.toggle("rotated");
  }
});
