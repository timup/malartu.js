import Controller from '@ember/controller';
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";

export default Controller.extend({

  dashboards: service(),

  user: service(),

  dashboard: null,

  buildButtonLoading: false,

  buildModalOpen: false,

  templateBuildSuccess: false,

  templateStatusCode: null,

  hasRequiredSchedules: computed("model.schedules.value", function() {
    let self = this;
    let activeIntegrations = self.get("model.schedules.value").map(schedule => {
      if (schedule.active) {
        return schedule.integration;
      }
    });
    return activeIntegrations.some(integration => {
      return self.get("model.template.value.integrations").includes(integration);
    });
  }),

  userFilter: computed("user.filter", function() {
    let filter = {};
    if (this.user.filter) {
      let split = this.user.filter.split("=");
      filter[split[0]] = split[1];
    }
    return filter;
  }),

  actions: {
    useTemplate() {
      this.buildTemplate();
    }
  },

  buildTemplate() {
    let self = this;
    let template = self.get("model.template.value");

    template.build(this.userFilter).then(
      function(response) {
        self.clearTemplateBuild();
        self.set("templateBuildSuccess", true);
        self.set("templateStatusCode", 201);

        let { dashboard, warnings } = response;
        self.set("dashboard", dashboard);
        self.dashboards.add(dashboard);

        if (warnings.length) {
          self.handleWarnings(warnings);
        } else {
          if (dashboard) {
            self.transitionToRoute("dashboard/show", dashboard.sid);
          }
        }
      },
      function(error) {
        self.handleErrors(error);
        self.clearTemplateBuild();
      }
    );
  },

  clearTemplateBuild() {
    this.set("buildButtonLoading", false);
    this.set("detailsModalOpen", false);
  },
});
