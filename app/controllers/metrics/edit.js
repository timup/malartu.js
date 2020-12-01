import Controller from "@ember/controller";
import { action, computed, set } from "@ember/object";
import { inject as service } from "@ember/service";

export default class MetricsEditController extends Controller {
  month = 10;

  year = 2020;

  selected = new Date();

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

  @computed("selected")
  get selectedDateString() {

    if (this.selected instanceof Date) {
      return new Date().toDateString();
    } else {
      return new Date(this.selected.start).toDateString();
    }
  }
}
