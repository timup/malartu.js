import Route from '@ember/routing/route';
import { task } from "ember-concurrency";
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  model: function(params) { 
    return { 
      dashboard: this.get("dashboardTask").perform(params.sid),
      // objects: this.get("objectsTask").perform(params.sid)
      sid: params.sid
    }; 
  },

  // model: function(params) { 
  //   return params; 
  // },

  dashboardTask: task(function*(dashboardSid){
    let dashboard = yield this.store.queryRecord('dashboard', { dashboardSid: dashboardSid });
    return dashboard;
  }),

  objectsTask: task(function*(dashboardSid){
    let objects = yield this.store.query('object', { dashboardSid: dashboardSid });
    return objects;
  }),
});
