import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  dashboards: service(),

  user: service(),

  buildButtonLoading: false,

  dashboard: null,

  emptyTemplatesImage,

  errorMessages: null,

  errorState: "warning",

  modalOpen: false,

  queryParams: {
    searchValue: "query",
    type: null
  },

  searchValue: null,

  selectedTemplate: null,

  showErrors: false,

  showWarningAction: false,

  filteredTemplates: computed(
    "model.templates.value.@each",
    "searchValue",
    "type",
    function() {
      let self = this;
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return self.store.peekAll("template").filter(function(template) {
          return (
            (template.kind === self.type &&
              template.name.toLowerCase().includes(query)) ||
            template.kind.toLowerCase().includes(query) ||
            template.integrations.some(function(integration) {
              return integration.toLowerCase().includes(query);
            })
          );
        });
      } else {
        if (self.type) {
          return self.store.peekAll("template").filter(function(template) {
            return template.kind === self.type;
          });
        } else {
          return self.get("model.templates.value");
        }
      }
    }
  ),

  actions: {
    closeModal() {
      this.set("modalOpen", false);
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
      this.set("modalOpen", true);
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

    template
      .build(filter)
      .then(function(response) {
        self.set("buildButtonLoading", false);
        self.set("modalOpen", false);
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
      })
      .catch(function(error) {
        self.handleErrors(error);
      });
  },

  handleErrors(error) {
    let messages = [];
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
  }
});
