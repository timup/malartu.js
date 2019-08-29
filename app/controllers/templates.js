import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  user: service(),

  emptyTemplatesImage,

  showErrors: false,

  warningMessages: null,

  actions: {
    hideErrors() {
      this.set("showErrors", false);
    },
    useTemplate(templateId) {
      this.buildTemplate(templateId);
    }
  },

  buildTemplate(templateId) {
    let self = this;
    let template = this.store.peekRecord("template", templateId);

    template
      .build({ client_id: this.user.account.id })
      .then(function(response) {
        console.log(response);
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
    // let messages = warnings.map(function(warning) {
    //   return `${warning.error.message} - ${warning.error.metric.name}`;
    // });

    let messages= [];

    let missingMetricErrors = warnings.map(function(warning) {
      if (warning.error.message === "Missing Metric Error") {
        return warning.error;
      }
    });

    let missingMetrics = missingMetricErrors.map(function(error) {
      return error.metric.name;
    });
    let missingMetricMessage =
      "The following metrics are missing: " + missingMetrics.join(", ");

    messages.push(missingMetricMessage);

    this.set("warningMessages", messages);
    this.set("showErrors", true);
  }
});

const resp = {
  dashboard: {
    created_at: "2019-08-29T13:54:04",
    customer_id: 1,
    filter: "client_id=1",
    id: 37,
    name: "Untitled",
    revoked: false,
    sid: "GusyVwdl-v28I-uGgb-zTtY-vMe5dccul228",
    updated_at: "2019-08-29T13:54:04"
  },
  warnings: [
    {
      error: {
        message: "Missing Metric Error",
        metric: {
          column: null,
          filter: null,
          name: "Gross Profit",
          report: "ProfitAndLoss",
          source: "xero"
        }
      },
      warning: true
    },
    {
      error: {
        message: "Missing Metric Error",
        metric: {
          column: null,
          filter: null,
          name: "Net Income",
          report: "ProfitAndLoss",
          source: "xero"
        }
      },
      warning: true
    },
    {
      error: {
        message: "Missing Metric Error",
        metric: {
          column: null,
          filter: null,
          name: "Operating Expenses",
          report: "ProfitAndLoss",
          source: "xero"
        }
      },
      warning: true
    },
    {
      error: {
        message: "Missing Metric Error",
        metric: {
          column: null,
          filter: null,
          name: "Gross Profit",
          report: "ProfitAndLoss",
          source: "xero"
        }
      },
      warning: true
    },
    {
      error: {
        message: "Missing Metric Error",
        metric: {
          column: null,
          filter: null,
          name: "Accounts Receivable",
          report: "BalanceSheet",
          source: "xero"
        }
      },
      warning: true
    }
  ]
};
