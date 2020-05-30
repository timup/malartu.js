import Controller from "@ember/controller";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";
import { task } from "ember-concurrency";

const emptyTemplatesImage = "/assets/images/empty-state/templates.svg";

export default Controller.extend({
  ajax: service(),

  user: service(),

  emptyTemplatesImage,

  queryParams: {
    searchValue: "query",
    type: null,
    integration: null
  },

  integration: null,

  searchValue: null,

  selectedCategoryFilter: null,

  selectedIntegrationFilter: null,

  filteredTemplates: computed(
    "model.templates.{isRunning,value,value.@each}",
    "integration",
    "searchValue",
    "selectedCategoryFilter",
    "selectedIntegrationFilter",
    "type",
    function() {
      let self = this;
      let templates;

      // TODO - abstract this to function
      if (self.type) {
        templates = self.store.peekAll("template").filter(function(template) {
          return template.kind === self.type;
        });
      } else {
        templates = self.get("model.templates.value");
      }

      // TODO - abstract this to function
      if (self.searchValue) {
        let query = self.searchValue.toLowerCase();
        return (templates || []).filter(function(template) {
          return (
            template.name.toLowerCase().includes(query) ||
            template.kind.toLowerCase().includes(query)
          );
        });
      }

      // TODO - abstract this to function
      if (self.integration) {
        return (templates || []).filter(function(template) {
          if (template.integrations) {
            return template.integrations.some(function(integration) {
              return integration.toLowerCase().includes(self.integration);
            });
          }
        });
      }

      // TODO - abstract this to function
      if (self.selectedIntegrationFilter) {
        let filter = self.selectedIntegrationFilter.firstObject;

        if (filter) {
          return (templates || []).filter(function(template) {
            if (template.integrations) {
              return template.integrations.some(function(integration) {
                return integration.toLowerCase().includes(filter);
              });
            }
          });
        }
      }

      return templates;
    }
  ),

  didInsertElement() {
    this.setScrollFade();
  },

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
  },

  schedules: computed("user.filter", function() {
    return this.get("schedulesTask").perform();
  }),

  schedulesTask: task(function*() {
    let schedules = yield this.get("ajax")
      .request("/i2/schedules")
      .then(
        resp => {
          return resp.schedules;
        },
        e => {
          return [];
        }
      );
    return schedules;
  }).cancelOn("deactivate")

});
