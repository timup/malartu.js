import Component from "@glimmer/component";
import { action, computed, set } from "@ember/object";

export default class UserDefinedMetricsTableEditorMetricRowComponent extends Component {

  @computed("args.{date,data,metric}")
  get datum() {
    return this.args.data.find((datum) => {
      return (
        new Date(datum.date).toDateString() == new Date(this.args.date).toDateString()
      );
    });
  }

}
