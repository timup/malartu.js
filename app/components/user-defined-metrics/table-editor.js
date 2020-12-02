import Component from "@glimmer/component";
import { action, computed, set } from "@ember/object";


export default class UserDefinedMetricsTableEditorComponent extends Component {
  cellHeight = 96;

  @computed("args.selectedDate")
  get selectedDateString() {
    return new Date(this.args.selectedDate).toDateString();
  }
}
