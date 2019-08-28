import Route from "@ember/routing/route";
import {computed } from "@ember/object";
import { task, timeout } from "ember-concurrency";

// const templateData = [
//   {
//     name: "Profit & Loss Board",
//     description:
//       "This template will build a basic board showcasing a profit and loss statement.",
//     integrations: ["quickbooks", "quickbooks_enterprise", "xero"]
//   },
//   {
//     name: "Balance Sheet",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//     integrations: ["quickbooks", "quickbooks_enterprise", "xero"]
//   },
//   {
//     name: "Tim's Magic Board",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//       integrations: ["quickbooks", "quickbooks_enterprise", "xero", "twitter", "facebook"]
//   },
//   {
//     name: "Another Dope Template",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//     integrations: ["quickbooks", "xero"]
//   },
//   {
//     name: "Profit & Loss Board",
//     description:
//       "This template will build a basic board showcasing a profit and loss statement.",
//     integrations: ["quickbooks", "quickbooks_enterprise", "xero"]
//   },
//   {
//     name: "Balance Sheet",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//     integrations: ["quickbooks", "quickbooks_enterprise", "xero"]
//   },
//   {
//     name: "Tim's Magic Board",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//     integrations: ["quickbooks", "quickbooks_enterprise", "xero", "twitter", "facebook"]
//   },
//   {
//     name: "Another Dope Template",
//     description:
//       "This template will build a basic board showcasing a balance sheet.",
//     integrations: ["quickbooks", "xero"]
//   }
// ];
const templateData = [];

export default Route.extend({

  model: function() {
    return { templates: this.get("templatesTask").perform() };
  },

  featured: computed("model", function() {

  }),

  templatesTask: task(function*() {
    // ember-data query pending backend
    //
    // let templates = yield this.store.findAll("template");
    // return templates;

    yield timeout(2000); // show that butter smooth skeletal load state
    let templates = yield templateData;
    return templates;
  }).cancelOn("deactivate")
});
