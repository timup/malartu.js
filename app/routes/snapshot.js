import Route from '@ember/routing/route';
import { task } from "ember-concurrency";

export default Route.extend({
  model: function(params) {
    return {
      goals: this.get("goalsTask").perform(),
      id: params.id,
      sid: params.sid
    };
  },

  goalsTask: task(function*(){
    let goals = yield this.store.findAll('goal');
    return goals;
  }),

});
