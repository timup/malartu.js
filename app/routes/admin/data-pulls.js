import Route from '@ember/routing/route';
import { task } from "ember-concurrency";
import { inject as service } from '@ember/service';

export default Route.extend({
  url: service(),
  model() {
    return {dataPulls: this.dataPullTask.perform() };
  },

  dataPullTask: task(function*() {
    var vars = this.url.getUrlVars();
    vars.admin = true
    let all = yield this.store.query("data-pull", vars);
    return all;
  })
});
