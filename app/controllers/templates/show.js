import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";
import { task, timeout } from "ember-concurrency";
import TemplateBuildError from "../../adapters/template-build-error";

export default Controller.extend({
  ajax: service(),

  dashboards: service(),

  user: service(),

  buildButtonLoading: false,

  buildModalOpen: false,

  dashboard: null,

  errorMessages: null,

  errorState: "warning",

  showErrors: false,

  showWarningAction: false,

  templateBuildSuccess: false,

  templateStatusCode: null,

  hasRequiredSchedules: computed(
    "user.filter",
    "schedules.{value,isRunning}",
    "model.template.{value,isRunning}",
    function () {
      if (
        this.get("schedules.isRunning") ||
        this.get("model.template.isRunning")
      ) {
        return true;
      }

      let templateIntegrations =  this.get("model.template.value.integrations") || [];
      let activeIntegrations = (this.get("schedules.value") || []).map(
        (schedule) => {
          if (schedule.active) {
            return schedule.integration;
          }
        }
      );
      if (templateIntegrations.length) {
        let compared = [];
        compared = templateIntegrations
          .map(function (i) {
            return activeIntegrations.includes(i);
          })
          .uniq();
        return compared.length == 1 && compared[0];
      }
      return true;
    }
  ),

  userFilter: computed("user.filter", function () {
    let filter = {};
    if (this.user.filter) {
      let split = this.user.filter.split("=");
      filter[split[0]] = split[1];
    }
    return filter;
  }),

  schedules: computed("user.filter", function () {
    return this.get("schedulesTask").perform();
  }),

  schedulesTask: task(function* () {
    let schedules = yield this.get("ajax")
      .request("/i2/schedules")
      .then(
        (resp) => {
          return resp.schedules;
        },
        (e) => {
          return [];
        }
      );
    return schedules;
  }).cancelOn("deactivate"),

  actions: {
    closeModal() {
      this.set("buildModalOpen", false);
    },

    useTemplate() {
      this.buildTemplate();
    },
  },

  buildTemplate() {
    let self = this;
    let template = self.get("model.template.value");

    self.set("buildButtonLoading", true);

    template.build(this.userFilter).then(
      function (response) {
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
            self.transitionToRoute("dashboard/show", dashboard.sid, {
              queryParams: { showTemplateInstructions: "true" },
            });
          }
        }
      },
      function (error) {
        self.set("buildModalOpen", true);
        self.handleErrors(error);
        self.clearTemplateBuild();
      }
    );
  },

  clearTemplateBuild() {
    this.set("buildButtonLoading", false);
    this.set("detailsModalOpen", false);
  },

  handleErrors(error) {
    let messages = [];
    let template = this.get("model.template.value");

    if (error instanceof TemplateBuildError) {
      this.set("templateStatusCode", 424);
      this.templateBuildTask.perform(template);
      return;
    }

    messages.push("A server error prevented the template from being built.");

    this.set("errorState", "critical");
    this.set("errorMessages", messages);
    this.set("showErrors", true);
  },

  handleWarnings(warnings) {
    let messages = [];
    let missingMetricErrors = warnings.map(function (warning) {
      if (warning.error.message === "Missing Metric Error") {
        return warning.error;
      }
    });
    let missingMetrics = missingMetricErrors.map(function (error) {
      return error.metric.name;
    });

    if (missingMetrics) {
      let missingMetricMessage =
        "Just so you know, the following metrics were not found: " +
        missingMetrics.join(", ");
      messages.push(missingMetricMessage);
      this.set("showWarningAction", true);
      this.set("errorState", "success");
    } else {
      messages.push("An unknown error has occured.");
      this.set("showWarningAction", false);
      this.set("errorState", "warning");
    }

    this.set("errorMessages", messages);
    this.set("showErrors", true);
  },

  templateBuildTask: task(function* (template, delay = 300) {
    let self = this;
    while (
      !self.templateBuildSuccess &&
      self.templateStatusCode === 424 &&
      self.buildModalOpen
    ) {
      yield template.build(self.userFilter).then(
        function (response) {
          self.set("templateBuildSuccess", true);
          self.set("templateStatusCode", 201);

          let { dashboard } = response;
          self.set("dashboard", dashboard);
          self.dashboards.add(dashboard);
        },
        function (error) {
          if (error instanceof TemplateBuildError) {
            return "";
          } else {
            self.set("templateStatusCode", 500);
          }
        }
      );
      yield timeout(delay);
      delay = delay * 1.5;
    }
  }).cancelOn("deactivate"),
});
