import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { later } from "@ember/runloop";
import { inject as service } from "@ember/service";

export default class MetricsController extends Controller {
  @service toast;

  @computed("model.metric")
  get metric() {
    return this.model.metric.content;
  } 

  @computed("model.data")
  get data() {
    return this.model.data;
  }

  @action
  saveMetric() {
    let metric = this.metric;

    if (metric.validate()) {
      metric
        .save()
        .then(() => {
          this.transitionToRoute("metrics");
          this.toast.toast({
            message: `Saved metric ${metric.name}`,
          });
        })
        .catch(this.handleMetricErrors());
    } else {
      this.handleMetricErrors();
      metric.rollbackAttributes();
    }
  }

  handleMetricErrors() {
    let metric = this.metric;

    if (metric.get("errors.name").length > 0) {
      let error = metric
        .get("errors.name")
        .map((error) => {
          return this.formatErrors(error);
        })
        .join(", ");
      set(this, "metricNameError", error);
    }
  }

  formatErrors(error) {
    return error.attribute.capitalize() + " " + error.message.join();
  }
}
