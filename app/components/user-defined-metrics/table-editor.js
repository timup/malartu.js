import Component from "@glimmer/component";
import { computed } from "@ember/object";

export default class UserDefinedMetricsTableEditorComponent extends Component {
  cellHeight = 96;

  @computed("args.metrics")
  get metrics() {
    return this.args.metrics;
  }

  @computed("args.selectedDate")
  get selectedDateString() {
    return new Date(this.args.selectedDate).toDateString();
  }
}
