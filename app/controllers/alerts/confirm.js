import Controller from '@ember/controller';
import { computed } from '@ember/object';
import { task } from 'ember-concurrency';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  router: service(),
  confirmed: computed(function() {
    return this.confirmTask.perform();
  }),
  confirmTask: task(function*() {
    let params = this.router.currentRoute.params;
    return yield this.get("ajax").put("/i2/goals/"+params.goal_id+"/alerts/"+params.id, {confirmed: true}).then((r) => {
      return r;
    }, ()=> {
      return [];
    });
  })
});
