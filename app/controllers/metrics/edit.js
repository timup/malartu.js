import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { inject as service } from "@ember/service";
import moment from "moment";

export default class MetricsEditController extends Controller {
  month = new Date().getUTCMonth();

  year = new Date().getUTCFullYear();

  selected = new Date();

  loading = false;

  @service toast

  @computed("model.metrics")
  get metrics() {
    return this.model.metrics;
  }

  @computed("selected")
  get selectedDateLabel() {
    return new Date(this.selected).toDateString();
  }

  @computed("selected")
  get selectedDateString() {
    return moment(this.selected).format("YYYY-MM-DD");
  }

  @action
  handleDatePickerChange(month, year) {
    this.setProperties({
      month,
      year,
    });
  }

  @action
  handleCellChange(metric, datum, value) {
    if (datum) {
      datum.value = value;
    } else {
      this.createDatum(metric, value);
    }
  }

  @action
  saveMetrics() {
    let promises = [];

    set(this, "loading", true)

    this.model.metrics.forEach((metric) => {
      let dirtyData = metric.data.filter((datum) => {
        return datum.hasDirtyAttributes;
      });

      dirtyData.forEach((datum) => {
        let promise = datum.save();
        console.log(promise)
        promises.push(promise)
      });
    });

    Promise.all(promises).then(value => {
      set(this, "loading", false)
      this.toast.toast({message: "Successfully updated data."})
      this.transitionToRoute("metrics")
    }).catch((error) => {
      this.toast.toast({message: "Failed to update data. Please try again."})
      this.transitionToRoute("metrics")
    })
  }

  createDatum(metric, value) {
    let date = this.selectedDateString;

    metric.data.createRecord({
      value: value,
      metric_id: metric.id,
      date: date,
      user_defined: true,
      timeframe: "day",
    });
  }
}
