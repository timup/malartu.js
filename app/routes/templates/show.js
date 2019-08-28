import Route from "@ember/routing/route";
import { task, timeout } from "ember-concurrency";

import faker from "faker";

const templateData = {
  name: faker.company.catchPhrase(),
  description: faker.lorem.paragraphs(),
  integrations: ["quickbooks", "quickbooks_enterprise", "xero"]
};

export default Route.extend({
  model: function(params) {
    return { template: this.get("templateTask").perform(params) };
  },

  templateTask: task(function*(params) {
    // ember-data query pending backend
    //
    // let templates = yield this.store.findRecord("template", params.template_id);
    // return templates;

    yield timeout(2000); // show that butter smooth skeletal load state
    let templates = yield templateData;
    return templates;
  }).cancelOn("deactivate")
});
