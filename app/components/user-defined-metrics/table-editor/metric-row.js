import Component from "@glimmer/component";
import { computed } from "@ember/object";
import moment from "moment";

export default class UserDefinedMetricsTableEditorMetricRowComponent extends Component {
  @computed("args.metric.data")
  get data() {
    console.log("updating data");

    console.log("metric data: ", this.args.metric.data);

    return this.args.metric.data;
  }

  @computed("args.{date,metric}", "data")
  get datum() {
    console.log("updating datum");

    let datum = this.data.find((datum) => {
      console.log(
        "comparing selected date",
        moment(this.args.date).format("YYYY-MM-DD")
      );
      console.log("comparing datum date", datum.date);

      // debugger;

      return datum.date == moment(this.args.date).format("YYYY-MM-DD");
    });

    console.log(datum);

    return datum;
  }
}
