import Route from "@ember/routing/route";
import { task } from "ember-concurrency";

export default Route.extend({
  model: function(params) {
    return { 
      template: this.get("templateTask").perform(params),
      schedules: this.get("schedulesTask").perform()
    };
  },

  schedulesTask: task(function*() {
    let schedules = yield this.store.peekAll("schedule");
    return schedules;
  }).cancelOn("deactivate"),

  templateTask: task(function*(params) {
    let template = yield this.store.peekRecord("template", params.template_id);
    return template;
  }).cancelOn("deactivate")
});
