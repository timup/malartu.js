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
        "Finance": [
          {
            "category": "finance",
            "created_at": "2019-07-17T20:57:09",
            "id": 12,
            "name": "QuickBooks",
            "timeframes": ["monthly", "daily"],
            "uid": "quickbooks",
            "updated_at": "2019-07-17T20:57:09",
            "active": true,
            "integrated": true
          },
          {
            "category": "finance",
            "created_at": "2019-07-17T20:57:09",
            "id": 12,
            "name": "Xero",
            "timeframes": ["monthly", "daily"],
            "uid": "xero",
            "updated_at": "2019-07-17T20:57:09",
            "active": false,
            "integrated": true
          },
          {
            "category": "finance",
            "created_at": "2019-07-17T20:57:09",
            "id": 12,
            "name": "QuickBooks Enterprise",
            "timeframes": ["monthly", "daily"],
            "uid": "quickbooksenterprise",
            "updated_at": "2019-07-17T20:57:09",
            "active": false,
            "integrated": true
          }
        ],
        "Operational": [
          {
            "category": "finance",
            "created_at": "2019-07-17T20:57:09",
            "id": 12,
            "name": "Salesloft",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "salesloft",
            "updated_at": "2019-07-17T20:57:09",
            "active": false,
            "integrated": true
          },
          {
            "category": "finance",
            "created_at": "2019-07-17T20:57:09",
            "id": 12,
            "name": "Gusto",
            "timeframes": ["monthly", "daily", "quarterly"],
            "uid": "gusto",
            "updated_at": "2019-07-17T20:57:09",
            "active": false,
            "integrated": false
          }
        ]
      },
      "schedules": [
        {
          "active": true,
          "client_id": null,
          "customer_id": 204,
          "expires_at": "2019-07-17T21:57:09",
          "integration": "quickbooks",
          "name": "QuickBooks",
          "pull_schedule": [
            {
              "interval": "1",
              "pulls": "1",
              "schedule": "day",
              "timeframe": "day"
            }
          ]
        }
      ]
    }

    // this.get("ajax").request("/i2/schedules"+filter).then((resp) => {
      console.log(resp)
      this.set("schedules", resp.schedules);
      var active = resp.schedules.filter(function(s) { return s.active; });
      this.set("activeSchedules", active.mapBy("integration"));
      this.set("integrationGroups", resp.integrations);
      
      // let object = Object.assign(...resp.schedules, {integrations: resp.integrations})

    // }, ()=> {
    // });
  },
});
