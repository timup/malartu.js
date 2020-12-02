import Component from "@glimmer/component";
import { action, computed, set } from "@ember/object";


export default class UserDefinedMetricsTableEditorComponent extends Component {
  cellHeight = 20;

  @computed("args.selectedDate")
  get selectedDateString() {
    if (this.args.selectedDate instanceof Date) {
      return new Date(this.args.selectedDate).toDateString();
    } else {
      return new Date(this.args.selectedDate.start).toDateString();
    }
  }
}
