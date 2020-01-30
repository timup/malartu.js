import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from '@ember/service';
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),

  user: service(),

  queryParams: {
    searchValue: "query",
    type: null
  },

  searchValue: null,

  filteredTemplates: computed(
    "model.templates.value.@each",
    "searchValue",
    "type",
    function() {
      let self = this;
      let templates;

      if (self.type) {
        templates = self.store.peekAll("template").filter(function(template) {
          return template.kind === self.type;
        });
      } else {
        templates = self.get("model.templates.value");
      }

      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return (templates || []).filter(function(template) {
          return (
            template.name.toLowerCase().includes(query) ||
            template.kind.toLowerCase().includes(query)
            // ||
            // template.integrations.some(function(integration) {
            //   return integration.toLowerCase().includes(query);
            // })
          );
        });
      }

      return templates;
    }
  ),

  schedules: computed("user.filter", function() {
    return this.get("schedulesTask").perform();
  }),
  
  schedulesTask: task(function*() {
    let schedules = yield this.get("ajax").request("/i2/schedules").then((resp) => {
      return resp.schedules;
    }, (e)=> {
      return [];
    });
    return schedules;
  }).cancelOn("deactivate"),

  actions: {

    filterTemplates(query) {
      if (query.length > 2) {
        this.set("searchValue", query);
      } else {
        if (query === "") {
          this.set("searchValue", query);
        }
        return;
      }
    }
  }
});
