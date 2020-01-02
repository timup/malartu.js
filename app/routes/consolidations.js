import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model() {

    return {
      consolidations: this.get("consolidationsTask").perform()
    };
  },

  consolidationsTask: task(function*() {
    let consolidations = yield this.store.peekAll("consolidation");

    console.log(consolidations)

    return consolidations;
  }).cancelOn("deactivate")
});