import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  user: service(),

  buildButtonLoading: false,

  emptyTemplatesImage,

  modalOpen: false,

  selectedTemplate: null,

  showErrors: false,

  showWarningAction: false,

  warningMessages: null,

  actions: {
    closeModal() {
      this.set("modalOpen", false);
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

    template
      .build({ client_id: this.user.account.id })
      .then(function(response) {
        self.set("buildButtonLoading", false);
        self.set("modalOpen", false);
        let { dashboard, warnings } = response;
        if (warnings) {
          self.handleWarnings(warnings);
        } else {
          if (dashboard) {
            self.transitionToRoute("dashboard/show", dashboard.sid);
          }
        }
      });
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
      messages.push("An unknown error has occured.")
      this.set("showWarningAction", false);
    }

    this.set("warningMessages", messages);
    this.set("showErrors", true);
  }
});
