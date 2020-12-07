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

  selectedMetrics = [];

  newMetric = { name: null, aggregate: "last", description: null };

  newMetricNameError = null;

  isAddingMetric = false;

  @computed("model.metrics", "searchValue")
  get filteredMetrics() {
    if (this.searchValue) {
      let self = this;
      return this.model.metrics.filter(function (metric) {
        let filter = metric.name
          .toLowerCase()
          .includes(self.searchValue.toLowerCase());

        return filter;
      });
    } else {
      return this.model.metrics;
    }
  }

  @action
  bulkMetricEdit(selectedMetrics, event) {
    this.transitionToRoute("metrics/edit", {
      queryParams: { metricIds: selectedMetrics },
    });
  }

  @action
  closeAddMetricModal() {
    set(this, "isAddingMetric", false);
  }

  @action
  filterMetrics(query) {
    if (query.length > 2) {
      set(this, "searchValue", query);
    } else {
      if (query === "") {
        this.set("searchValue", query);
      }
      return;
    }
  }

  @action
  handleAddMetric() {
    set(this, "isAddingMetric", true);
  }

  @action
  handleMetricClick(metric_id) {
    this.transitionToRoute("metrics/show", metric_id);
  }

  @action
  saveNewMetric() {
    let metric = this.store.createRecord("metric", this.newMetric);

    if (metric.validate()) {
      metric
        .save()
        .then(() => {
          this.toast.toast({
            message: `Saved metric ${metric.name}`,
          });
          this.send("closeAddMetricModal");
        })
        .catch((error) => {
          this.handleServerError(error);
        });
    } else {
      this.handleMetricValidationErrors(metric);
      metric.destroyRecord();
    }
  }

  formatErrors(error) {
    return error.attribute.capitalize() + " " + error.message.join();
  }

  handleMetricValidationErrors(metric) {
    if (metric.get("errors.name").length > 0) {
      let error = metric
        .get("errors.name")
        .map((error) => {
          return this.formatErrors(error);
        })
        .join(", ");
      set(this, "newMetricNameError", error);
    }
  }

  handleServerError(error) {
    this.toast.toast({ message: error.message });
    this.send("closeAddMetricModal");
    this.resetNewMetricModel();
  }

  resetNewMetricModel() {
    set(this, "newMetric", {
      name: null,
      aggregate: "last",
      description: null,
    });
    set(this, "newMetricNameError", null);
  }
}
