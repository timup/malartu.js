import Component from "@glimmer/component";
import { computed } from "@ember/object";
import moment from "moment";

export default class UserDefinedMetricsTableEditorMetricRowComponent extends Component {
  @computed("args.metric.data")
  get data() {
    return this.args.metric.data;
  }

  @computed("args.{date,metric}", "data")
  get datum() {
    let datum = this.data.find((datum) => {
      return datum.date == moment(this.args.date).format("YYYY-MM-DD");
    });

    return datum;
  }
}
