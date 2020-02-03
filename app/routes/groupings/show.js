import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import { observer } from "@ember/object";
import { task } from "ember-concurrency";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";

export default Route.extend(NotLoggedIn, {
  user: service(),

  // eslint-disable-next-line ember/no-observers
  workspaceObserver: observer("user.filter", function() {
    this.store.unloadAll("grouping");
    this.store.unloadAll("customMetric");
    this.controller.set("customMetrics", null);
    this.refresh();
  }),

  model(params) {
    return {
      grouping: this.get("groupingTask").perform(params.grouping_id)
    };
  },

  deactivate() {
    if (this.controller.model.grouping) {
      this.controller.model.grouping.value.rollbackAttributes();
    }
    this.store.unloadAll("customMetric");
    this.controller.set("customMetrics", null);
  },

  setupController(controller, model) {
    this._super(controller, model);
    if (controller.isNew) {
      controller.set("showNewDetailsModal", true);
    }
  },

  groupingTask: task(function*(grouping_id) {
    let grouping = yield this.store.peekRecord("grouping", grouping_id);

    if (!grouping) {
      this.transitionTo("groupings");
    } else {
      let customMetrics = yield this.get("customMetricsTask").perform(grouping);

      grouping.set("customMetrics", customMetrics);
      this.controllerFor("groupings/show").set(
        "customMetrics",
        customMetrics.toArray()
      );

      return grouping;
    }
  }).cancelOn("deactivate"),

  customMetricsTask: task(function*(grouping) {
    let customMetrics;

    if (!grouping.name) {
      customMetrics = yield [];
    } else {
      customMetrics = yield this.store.findAll("customMetric", {
        adapterOptions: {
          grouping: grouping.name,
          clientId: this.get("user.clientId")
        }
      });
    }

    return customMetrics;
  }).cancelOn("deactivate")
});
