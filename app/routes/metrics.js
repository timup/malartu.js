import Route from "@ember/routing/route";
import RSVP from "rsvp";
import { computed } from "@ember/object";
import { observes } from "@ember-decorators/object";
import { inject as service } from "@ember/service";

export default class MetricsRoute extends Route {
  @service user;

  beforeModel() {
    this.store.unloadAll("metric");
  }

  model() {
    return RSVP.hash({
      metrics: this.store.findAll("metric"),
    });
  }

  resetController(controller, isExiting, transition) {
    if (isExiting) {
      // isExiting would be false if only the route's model was changing
      controller.set("selectedMetrics", []);
    }
  }
}
