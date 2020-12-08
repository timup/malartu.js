import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { inject as service } from "@ember/service";

export default class MetricsController extends Controller {
  @service toast;

  aggregateOptions = [
    { label: "Last", value: "last" },
    { label: "Sum", value: "sum" },
    { label: "Average", value: "average" },
  ];

  @computed("model.metric")
  get metric() {
    return this.model.metric;
  }

  @computed("model.data.isFulfilled", "model.metric.isFulfilled")
  get data() {
    if (this.model.data.isFulfilled && this.model.metric.isFulfilled) {
      return this.model.data.filter((datum) => {
        return datum.metric_id == this.metric.id;
      });
    } else {
      return [];
    }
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
        .catch(() => {
          this.handleMetricErrors()
        });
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
