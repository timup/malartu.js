import Route from "@ember/routing/route";
import RSVP from "rsvp";

export default class MetricsRoute extends Route {
  beforeModel() {
    this.store.unloadAll("metric");
    this.store.unloadAll("datum");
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
