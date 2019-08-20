import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  bar: "schedule",
  clientChange: observer("user.filter", "filter", function() {
    this.fetchSchedules();
  }),
  didInsertElement: function() {
    this.fetchSchedules();
  },
  fetchSchedules: function() {
    var filter = "";
    if(this.get("filter") && this.get("filter").length > 0) { filter = "?"+this.get("filter"); }

    let resp = {
      "integrations": {
        "User & Customer": [
          {
            "category": "user_customer",
            "description": "Connect user data and event tracking from Google Analytics.",
            "id": 1,
            "name": "Google Analytics",
            "timeframes": ["daily"],
            "uid": "google_analytics",
            "active": false,
            "integrated": false
          },
          {
            "category": "user_customer",
            "description": "Connect sales and customer data from your Shopify store.",
            "id": 2,
            "name": "Shopify",
            "timeframes": ["daily"],
            "uid": "shopify",
            "active": false,
            "integrated": false
          }
        ],
        "Financial": [
          {
            "category": "financial",
            "description": "Connect financial data and accounting information from QuickBooks online.",
            "id": 3,
            "name": "QuickBooks",
            "timeframes": ["monthly", "daily"],
            "uid": "quickbooks",
            "active": false,
            "integrated": true
          },
          {
            "category": "financial",
            "description": "Connect financial data and accounting information from Xero.",
            "id": 4,
            "name": "Xero",
            "timeframes": ["monthly", "daily"],
            "uid": "xero",
            "active": false,
            "integrated": true
          },
          {
            "category": "financial",
            "description": "Connect financial data and accounting information from On Premise QuickBooks.",
            "id": 5,
            "name": "QuickBooks Enterprise",
            "timeframes": ["monthly", "daily"],
            "uid": "quickbooks_enterprise",
            "active": false,
            "integrated": true
          },
          {
            "category": "financial",
            "description": "Connect financial data from Square.",
            "id": 6,
            "name": "Square",
            "timeframes": ["monthly", "daily"],
            "uid": "square",
            "active": false,
            "integrated": false
          },
          {
            "category": "financial",
            "description": "Connect financial data from Stripe.",
            "id": 7,
            "name": "Stripe",
            "timeframes": ["monthly", "daily"],
            "uid": "stripe",
            "active": false,
            "integrated": false
          }
        ],
        "Sales": [
          {
            "category": "sales",
            "description": "Connect sales data from Salesforce.",
            "id": 12,
            "name": "Salesforce",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "salesforce",
            "active": false,
            "integrated": false
          },
          {
            "category": "sales",
            "description": "Connect sales data from Salesloft.",
            "id": 12,
            "name": "Salesloft",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "salesloft",
            "active": false,
            "integrated": true
          },
          {
            "category": "sales",
            "description": "Connect foundation and non-profit CRM data from Neon.",
            "id": 12,
            "name": "Neon",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "neon",
            "active": false,
            "integrated": false
          }
        ],
        "Marketing": [
          {
            "category": "marketing",
            "description": "Connect company page data from Facebook.",
            "id": 12,
            "name": "Facebook",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "facebook",
            "active": false,
            "integrated": false
          },
          {
            "category": "marketing",
            "description": "Connect social data from Twitter.",
            "id": 12,
            "name": "Twitter",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "twitter",
            "active": false,
            "integrated": false
          },
          {
            "category": "marketing",
            "description": "Connect email marketing data from iContact.",
            "id": 12,
            "name": "iContact",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "icontact",
            "active": false,
            "integrated": false
          },
          {
            "category": "marketing",
            "description": "Connect email marketing data from Mailchimp.",
            "id": 12,
            "name": "Mailchimp",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "mailchimp",
            "active": false,
            "integrated": false
          },
          {
            "category": "marketing",
            "description": "Connect SEM data from SEMrush.",
            "id": 12,
            "name": "SEMrush",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "sem_rush",
            "active": false,
            "integrated": false
          }
        ],
        "Operational": [
          {
            "category": "operational",
            "description": "Connect time tracking, invoice, and expense data from Harvest.",
            "id": 12,
            "name": "Harvest",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "harvest",
            "active": false,
            "integrated": false
          }
        ],
        "Everything Else": [
          {
            "category": "misc",
            "description": "Push data from anywhere to Malartu for analysis.",
            "id": 12,
            "name": "Malartu API",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "api",
            "active": false,
            "integrated": false
          },
          {
            "category": "misc",
            "description": "Connect data using Zapier.",
            "id": 12,
            "name": "Zapier",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "zapier",
            "active": false,
            "integrated": false
          },
        ]
      }
    }

    // this.get("ajax").request("/i2/schedules"+filter).then((resp) => {
      // this.set("schedules", resp.schedules);
      // var active = resp.schedules.filter(function(s) { return s.active; });
      // this.set("activeSchedules", active.mapBy("integration"));
      this.set("integrationGroups", resp.integrations);
      
      // let object = Object.assign(...resp.schedules, {integrations: resp.integrations})

    // }, ()=> {
    // });
  },
});
