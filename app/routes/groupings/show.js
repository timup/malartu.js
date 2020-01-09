import Route from '@ember/routing/route';
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

export default Route.extend({

  user: service(),

  model(params) {
    return {
      grouping: this.get("groupingTask").perform(params.grouping_id)
    }
  },

  groupingTask: task(function*(grouping_id) {
    let grouping = yield this.store.peekRecord('grouping', grouping_id);

    if (!grouping) {
      this.transitionTo("groupings");
    }

    return grouping;
  }).cancelOn("deactivate"),

});