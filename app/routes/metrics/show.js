import Route from "@ember/routing/route";
import RSVP from "rsvp";
import { action } from "@ember/object";
import { inject as service } from "@ember/service";

export default class MetricsShowRoute extends Route {
  @service store;

  @service toast;

  beforeModel() {
    this.store.unloadAll("datum");
  }

  // If you do not define a model hook for a route, it will default to using Ember Data
  // to look up the record, as shown below:
  // model(params) {
  // return this.store.findRecord('metric', params.metric_id);
  // }

  model(params) {
    let metric = this.store.findRecord("metric", params.metric_id);
    let data = this.store.findAll("datum", {
      adapterOptions: { metric_id: params.metric_id },
    });

    return RSVP.hash({
      metric: metric,
      data: data,
    });
  }

  afterModel(model) {
    if (!model.metric.id) {
      this.transitionTo("metrics");
    }
  }

  @action
  error(error, transition) {
    if (error.errors.get("length") > 0) {
      const notFound = (error) => error.status == 404;
      if (error.errors.some(notFound)) {
        this.toast.toast({ message: "Metric could not be found." });
      }

      this.replaceWith("metrics");
    } else {
      // Let the route above this handle the error.
      return true;
    }
  }

  resetController(controller, isExiting, transition) {
    if (isExiting) {
      // isExiting would be false if only the route's model was changing
      this.store.unloadAll("datum");
    }
  }
}
