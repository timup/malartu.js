import Component from "@ember/component";
import { computed } from "@ember/object";
import { inject as service } from '@ember/service';

export default Component.extend({
  router: service(),
  hasRequiredSchedules: computed("schedules", function() {
    let self = this;
    let activeIntegrations = self.get("schedules").map(schedule => {
      if (schedule.active) {
        return schedule.integration;
      }
    });
    return activeIntegrations.some(integration => {
      return self.get("item.integrations").includes(integration);
    });
  }),
  actions: {
    transitionToTemplate() {
      this.router.transitionTo("/templates/"+this.item.id+"/"+this.item.slug);
    }
  }
});
