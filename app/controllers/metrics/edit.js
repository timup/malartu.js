import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { inject as service } from "@ember/service";
import moment from "moment";

export default class MetricsEditController extends Controller {
  month = new Date().getUTCMonth();

  year = new Date().getUTCFullYear();

  selected = new Date();

  @computed("selected")
  get selectedDateLabel() {
    return new Date(this.selected).toDateString();
  }

  @computed("selected")
  get selectedDateString() {
    return moment(this.selected.start).format("YYYY-MM-DD");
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
      this.createOrUpdateDatum(metric, value)
    }
  }

  createDatum(metric, value) {
    let date = this.selectedDateString

    metric.data.createRecord({
      value: value,
      metric_id: metric.id,
      date: date,
      user_defined: true,
    });
  }
}
