import Route from "@ember/routing/route";
import notLoggedIn from "../mixins/notloggedin";
import { inject as service } from "@ember/service";

export default Route.extend(notLoggedIn, {
  ajax: service(),
  toast: service(),
  model: function() {
    // TODO - Remove this 
    // 
    // return this.ajax.request('kpi/goals?alerts=true').then((response) => {
    //   return response;
    // }, ()=> {
    // });

    // TODO - this is the ember data way to fomr the query above ^
    // 
    // return this.store.query('goal', {
    //   filter: {
    //     alerts: true
    //   }
    // });

    return {
      goals: [
        {
          id: 1,
          customer_id: 1,
          display_increment: "monthly",
          green: 30000.0,
          metric_uid: "arr-custommetric",
          name: "ARR",
          operator: "greater",
          red: 20000.0,
          values_set: true,
          rid: "123456",
          alert: {}
        },
        {
          id: 2,
          customer_id: 1,
          display_increment: "monthly",
          green: 30000.0,
          metric_uid: "arr-custommetric",
          name: "ARR",
          operator: "greater",
          red: 20000.0,
          values_set: true,
          rid: "234567",
          alert: {}
        },
        {
          id: 2,
          customer_id: 1,
          display_increment: "monthly",
          green: 30000.0,
          metric_uid: "arr-custommetric",
          name: "ARR",
          operator: "greater",
          red: 20000.0,
          values_set: true,
          rid: "234567",
          alert: {}
        },
        {
          id: 2,
          customer_id: 1,
          display_increment: "monthly",
          green: 30000.0,
          metric_uid: "arr-custommetric",
          name: "ARR",
          operator: "greater",
          red: 20000.0,
          values_set: true,
          rid: "234567",
          alert: {}
        },
        {
          id: 2,
          customer_id: 1,
          display_increment: "monthly",
          green: 30000.0,
          metric_uid: "arr-custommetric",
          name: "ARR",
          operator: "greater",
          red: 20000.0,
          values_set: true,
          rid: "234567",
          alert: {}
        },
      ],
      customer: { id: 1 }
    };
  },
  afterModel: function(model, transition) {
    // TODO - capture transition params from link-to routes
    // 
    // var params = transition.queryParams;
    // if (params.sid && params.dashboard) {
    //   this.controllerFor("goals").addGoalsFrom(params.sid, params.dashboard);
    // }
    // if (params.from) {
    //   this.controllerFor("goals").set("from", params.from);
    // }

    // this.controllerFor("goals").set("from", 1);
  }
});
