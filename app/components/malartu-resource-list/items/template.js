import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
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
  })
});
