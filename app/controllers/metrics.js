import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { tracked } from '@glimmer/tracking';
import { inject as service } from "@ember/service";

export default class MetricsController extends Controller {
  selectedMetrics = [];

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
    console.log(selectedMetrics);
    this.transitionToRoute("metrics/edit", {
      queryParams: { metricIds: selectedMetrics },
    });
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
  handleMetricClick(metric_id) {
    this.transitionToRoute("metrics/show", metric_id);
  }
}
