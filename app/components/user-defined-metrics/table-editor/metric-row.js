import Component from "@glimmer/component";
import { action, computed, set } from "@ember/object";

export default class UserDefinedMetricsTableEditorMetricRowComponent extends Component {

  @computed("args.date")
  get datum() {

    let self = this;
    let datum = this.args.data.find((datum) => {
      console.log("datum date:",  new Date(datum.date).toDateString());
      console.log("selected date:", new Date(self.args.date).toDateString());

      return (
        new Date(datum.date).toDateString() == new Date(self.args.date).toDateString()
      );
    });

    return datum;
  }
}
