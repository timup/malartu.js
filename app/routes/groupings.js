import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model() {
    return {
      groupings: this.get("groupingsTask").perform()
    };
  },

  groupingsTask: task(function*() {
    let groupings = yield [{id: 1, name: "Grouping 1"}];

    console.log(groupings);

    return groupings;
  }).cancelOn("deactivate")
});
