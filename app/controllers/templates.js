import Controller from "@ember/controller";
import { computed } from "@ember/object";

export default Controller.extend({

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
        return templates.filter(function(template) {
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
