import Route from '@ember/routing/route';
import { task } from "ember-concurrency";

export default Route.extend({
  model(m) {
    return this.dataPullTask.perform(m.id);
  },

  dataPullTask: task(function*(id) {
    let record = yield this.store.queryRecord("data-pull", {admin: true, id: id});
    return record;
  })
});
