import Route from "@ember/routing/route";
import RSVP from 'rsvp';

export default class MetricsRoute extends Route {
  model() {
    return RSVP.hash({
      metrics: this.store.findAll("metric"),
    });
  }
}
