import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import TemplateBuildError from "../adapters/template-build-error";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  dashboards: service(),

  user: service(),

  buildButtonLoading: false,

  buildModalOpen: false,

  dashboard: null,

  emptyTemplatesImage,

  errorMessages: null,

  errorState: "warning",

  detailsModalOpen: false,

  queryParams: {
    searchValue: "query",
    type: null
  },

  searchValue: null,

  selectedTemplate: null,

  showErrors: false,

  showWarningAction: false,

  templateBuildSuccess: false,

  filteredTemplates: computed(
    "model.templates.value.@each",
    "searchValue",
    "type",
    function() {
      let self = this;
      let templates;

      if (self.type) {
        templates = self.store.peekAll("template").filter(function(template) {
          return template.kind === self.type;
        });
      } else {
        templates = self.get("model.templates.value");
      }

      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return templates.filter(function(template) {
          return (
            template.name.toLowerCase().includes(query) ||
            template.kind.toLowerCase().includes(query)
            // ||
            // template.integrations.some(function(integration) {
            //   return integration.toLowerCase().includes(query);
            // })
          );
        });
      }

      return templates;
    }
  ),

  actions: {
    closeModal() {
      this.set("detailsModalOpen", false);
      this.set("buildModalOpen", false);
    },

    consoleLog(value) {
      console.log(value);
    },

    filterTemplates(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    },

    hideErrors() {
      this.set("showErrors", false);
    },

    selectTemplate(templateId) {
      let template = this.store.peekRecord("template", templateId);
      this.set("selectedTemplate", template);
      this.set("detailsModalOpen", true);
    },

    useTemplate(templateId) {
      this.set("buildButtonLoading", true);
      this.buildTemplate(templateId);
    }
  },

  buildTemplate(templateId) {
    let self = this;
    let template = this.store.peekRecord("template", templateId);
    var filter = {};
    if (this.user.filter) {
      var split = this.user.filter.split("=");
      filter[split[0]] = split[1];
    }

    template.build(filter).then(
      function(response) {
        self.clearTemplateBuild();
        self.set("templateBuildSuccess", true);
        let { dashboard, warnings } = response;
        self.set("dashboard", dashboard);
        self.dashboards.add(dashboard);

        if (warnings.length) {
          self.handleWarnings(warnings);
        } else {
          if (dashboard) {
            // self.transitionToRoute("dashboard/show", dashboard.sid);
            self.set("buildModalOpen", true);
          }
        }
      },
      function(error) {
        self.handleErrors(error);
        self.clearTemplateBuild();
      }
    );
  },

  handleErrors(error) {
    let messages = [];

    if (error instanceof TemplateBuildError) {
      return this.set("buildModalOpen", true);
    }

    messages.push("A server error prevented the template from being built.");

    this.set("errorState", "critical");
    this.set("errorMessages", messages);
    this.set("showErrors", true);
  },

  handleWarnings(warnings) {
    let messages = [];
    let missingMetricErrors = warnings.map(function(warning) {
      if (warning.error.message === "Missing Metric Error") {
        return warning.error;
      }
    });
    let missingMetrics = missingMetricErrors.map(function(error) {
      return error.metric.name;
    });

    if (missingMetrics) {
      let missingMetricMessage =
        "The following metrics are missing: " + missingMetrics.join(", ");
      messages.push(missingMetricMessage);
      this.set("showWarningAction", true);
    } else {
      messages.push("An unknown error has occured.");
      this.set("showWarningAction", false);
    }

    this.set("errorState", "warning");
    this.set("errorMessages", messages);
    this.set("showErrors", true);
  },

  clearTemplateBuild() {
    this.set("buildButtonLoading", false);
    this.set("detailsModalOpen", false);
  }
});
