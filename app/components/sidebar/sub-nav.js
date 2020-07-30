import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import config from "malartu-frontend/config/environment";

export default Component.extend({
  ajax: service(),

  dashboards: service(),

  router: service(),

  url: service(),

  user: service(),

  dataMenuOpen: false,

  settingsMenuOpen: false,

  templatesMenuOpen: false,

  environment: computed(function () {
    return config.APP.environment;
  }),

  onSetup: computed("router.currentURL", function () {
    return this.router.currentURL == "/setup";
  }),

  actions: {
    createDashboard: function (forecast = false) {
      this.get("ajax")
        .post("/i2/dashboards", { forecast: forecast })
        .then(
          (response) => {
            this.get("dashboards").add(response.dashboard);
            var route = "dashboard";
            if (forecast) {
              route = "forecasts";
            }
            this.get("router").transitionTo(
              route + "/show",
              response.dashboard.sid
            );
          },
          (error) => {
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
    },
  },

  rotateIcon(target) {
    let icon = target.parentElement.querySelector("svg.rotatable");
    icon.classList.toggle("rotated");
  },
});
