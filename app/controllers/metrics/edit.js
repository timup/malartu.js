import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { inject as service } from "@ember/service";
import moment from "moment";

export default class MetricsEditController extends Controller {
  month = new Date().getUTCMonth();

  year = new Date().getUTCFullYear();

  selected = { start: new Date() };

  @computed("selected")
  get selectedDateString() {
    if (this.selected instanceof Date) {
      return new Date().toDateString();
    } else {
      return new Date(this.selected.start).toDateString();
    }
  }

  @action
  handleSelectDate(date) {
    console.log(date);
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
      let date = moment(this.selected.start).format("YYYY-MM-DD");
      let datum = this.store.createRecord("datum", {
        value: value,
        metric_id: metric.id,
        date: date,
        user_defined: true,
      });
    }
    
  }
}
