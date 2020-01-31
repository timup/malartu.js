import Route from '@ember/routing/route';
import { task } from "ember-concurrency";
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  model: function(params) {
    return {
      dashboard: this.get("dashboardTask").perform(params.sid),
      goals: this.get("goalsTask").perform(),
      sid: params.sid
    };
  },

  dashboardTask: task(function*(dashboardSid){
    let dashboard = yield this.store.queryRecord('dashboard', { dashboardSid: dashboardSid });

    if (dashboard) {
      let template = yield this.get("templateTask").perform(dashboard)

      if (template) {
        this.controller.set("template", template);
      }
    }

    return dashboard;
  }),

  goalsTask: task(function*(){
    let goals = yield this.store.findAll('goal');
    return goals;
  }),

  templateTask: task(function*(dashboard) {
    let template = yield dashboard.template;

    return template
  }),

});
