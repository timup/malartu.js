import Component from "@glimmer/component";
import { action, computed, set } from "@ember/object";


export default class UserDefinedMetricsTableEditorComponent extends Component {
  cellHeight = 96;

  @computed("args.metrics")
  get metrics() {
    console.log("updating metrics")
    return this.args.metrics;
  }

  @computed("args.selectedDate")
  get selectedDateString() {
    return new Date(this.args.selectedDate).toDateString();
  }
}
