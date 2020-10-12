import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, observer } from "@ember/object";
import config from "malartu-frontend/config/environment";

export default Component.extend({
  ajax: service(),

  router: service(),

  url: service(),

  user: service(),

  bar: "schedule",

  loading: true,

  showingRequestModal: false,

  clientChange: observer("user.filter", "filter", function () {
    this.fetchSchedules();
  }),

  developmentFeature: computed(function() {
    return config.APP.environment == "development" || config.APP.environment == "staging";
  }), 

  actions: {
    closeModal() {
      this.set("showingRequestModal", false);
    },
    moveToSchedule(uid) {
      var params = "";
      if (this.url.pop && this.url.pop.length > 0) {
        params = "?pop=" + this.url.pop;
      }
      this.router.transitionTo("/schedules/" + uid + params);
    },
    setParam(key, value) {
      this.url.setParam(key, value);
    },
    showRequestModal() {
      this.set("showingRequestModal", true);
    },
    goTo() {
      if (this.user.customer.plan.client) {
        this.user.setAccountFilter(null);
        this.router.transitionTo("/dashboard?clientID=" + this.user.account.id);
      } else {
        this.router.transitionTo("settings");
      }
    },
  },

  didInsertElement: function () {
    this.fetchSchedules();
  },
  fetchSchedules: function () {
    var filter = "";
    if (this.get("filter") && this.get("filter").length > 0) {
      filter = "?" + this.get("filter");
    }

    let stubbedResponse = {
      integrations: {
        "User & Customer": [
          {
            category: "user_customer",
            description:
              "Connect user data and event tracking from Google Analytics.",
            name: "Google Analytics",
            timeframes: ["daily"],
            uid: "google_analytics",
            active: false,
            integrated: true,
          },
          {
            category: "user_customer",
            description:
              "Connect sales and customer data from your Shopify store.",
            name: "Shopify",
            timeframes: ["daily"],
            uid: "shopify",
            active: false,
            integrated: true,
          },
        ],
        Financial: [
          {
            category: "financial",
            description:
              "Connect financial data and accounting information from FreshBooks.",
            name: "FreshBooks",
            timeframes: ["monthly", "daily"],
            uid: "freshbooks",
            active: false,
            integrated: true,
          },
          {
            category: "financial",
            description:
              "Connect financial data and accounting information from QuickBooks online.",
            name: "QuickBooks",
            timeframes: ["monthly", "daily"],
            uid: "quickbooks",
            active: false,
            integrated: true,
          },
          // {
          //   category: "financial",
          //   description:
          //     "Connect financial data and accounting information from On Premise QuickBooks.",
          //   name: "QuickBooks Enterprise",
          //   timeframes: ["monthly", "daily"],
          //   uid: "quickbooks_enterprise",
          //   active: false,
          //   integrated: true
          // },
          {
            category: "financial",
            description: "Connect financial data from Square.",
            name: "Square",
            timeframes: ["daily"],
            uid: "square",
            active: false,
            integrated: true,
          },
          {
            category: "financial",
            description: "Connect financial data from Stripe.",
            name: "Stripe",
            timeframes: ["daily"],
            uid: "stripe",
            active: false,
            integrated: true,
          },
          {
            category: "financial",
            description:
              "Connect financial data and accounting information from Xero.",
            name: "Xero",
            timeframes: ["monthly", "daily"],
            uid: "xero",
            active: false,
            integrated: true,
          },
        ],
        Sales: [
          // {
          //   category: "sales",
          //   description: "Connect sales data from Salesforce.",
          //   name: "Salesforce",
          //   timeframes: ["monthly", "daily", "quarterly"],
          //   uid: "salesforce",
          //   active: false,
          //   integrated: false
          // },
          {
            category: "sales",
            description: "Connect sales data from Salesloft.",
            name: "SalesLoft",
            timeframes: ["monthly", "daily", "quarterly"],
            uid: "salesloft",
            active: false,
            integrated: true,
          },
          // {
          //   category: "sales",
          //   description:
          //     "Connect foundation and non-profit CRM data from Neon.",
          //   name: "Neon",
          //   timeframes: ["monthly", "daily", "quarterly"],
          //   uid: "neon",
          //   active: false,
          //   integrated: false
          // }
        ],
        Marketing: [
          {
            category: "marketing",
            description: "Connect advertising data from Facebook Ads.",
            name: "Facebook Ads",
            timeframes: ["daily"],
            uid: "facebook_ads",
            active: false,
            integrated: true,
            beta: true,
          },
          {
            category: "marketing",
            description: "Connect data from Instagram Business Accounts.",
            name: "Instagram",
            timeframes: ["daily"],
            uid: "instagram",
            active: false,
            integrated: true,
            beta: true,
          },
          // {
          //   category: "marketing",
          //   description: "Connect social data from Twitter.",
          //   name: "Twitter",
          //   timeframes: ["monthly", "daily", "quarterly"],
          //   uid: "twitter",
          //   active: false,
          //   integrated: false
          // },
          // {
          //   category: "marketing",
          //   description: "Connect email marketing data from iContact.",
          //   name: "iContact",
          //   timeframes: ["monthly", "daily", "quarterly"],
          //   uid: "icontact",
          //   active: false,
          //   integrated: false
          // },
          {
            category: "marketing",
            description: "Connect email marketing data from Mailchimp.",
            name: "Mailchimp",
            timeframes: ["daily"],
            uid: "mailchimp",
            active: false,
            integrated: true,
          },
          // {
          //   category: "marketing",
          //   description: "Connect SEM data from SEMrush.",
          //   name: "SEMrush",
          //   timeframes: ["monthly", "daily", "quarterly"],
          //   uid: "sem_rush",
          //   active: false,
          //   integrated: false
          // }
        ],
        Operational: [
          {
            category: "operational",
            description: "Connect business management data from ClubReady.",
            name: "ClubReady",
            timeframes: ["monthly"],
            uid: "club_ready_excel",
            active: false,
            integrated: true,
          },
          {
            category: "operational",
            description:
              "Connect time tracking, invoice, and expense data from Harvest.",
            name: "Harvest",
            timeframes: ["monthly"],
            uid: "harvest",
            active: false,
            integrated: true,
          },
          {
            category: "operational",
            description: "Connect sales and marketing data from Hubspot.",
            name: "Hubspot",
            timeframes: ["daily"],
            uid: "hubspot",
            active: false,
            integrated: true,
          },
          {
            category: "operational",
            description: "Connect business management data from Mindbody.",
            name: "Mindbody",
            timeframes: ["daily"],
            uid: "mindbody",
            active: false,
            integrated: this.developmentFeature,
          },
          {
            category: "financial",
            description:
              "Connect time tracking, payroll, and project data from TSheets.",
            name: "TSheets",
            timeframes: ["daily"],
            uid: "tsheets",
            active: false,
            integrated: true,
          },
        ],
        "Everything Else": [
          {
            category: "misc",
            description: "Push data from anywhere to Malartu for analysis.",
            name: "Malartu API",
            timeframes: ["monthly", "daily", "quarterly"],
            uid: "api",
            active: false,
            integrated: false,
          },
          {
            category: "misc",
            description: "Connect data using Zapier.",
            name: "Zapier",
            timeframes: ["monthly", "daily", "quarterly"],
            uid: "zapier",
            active: false,
            integrated: false,
          },
        ],
      },
    };

    this.get("ajax")
      .request("/i2/schedules" + filter)
      .then(
        (resp) => {
          this.set("schedules", resp.schedules);
          var active = resp.schedules.filter(function (s) {
            return s.active;
          });
          this.set("activeSchedules", active.mapBy("integration"));
          this.set("limited", resp.limited);

          this.set("loading", false);

          // using stubbed data
          this.set("integrationGroups", stubbedResponse.integrations);
        },
        () => {}
      );
  },
});
