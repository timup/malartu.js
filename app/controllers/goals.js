import Controller from "@ember/controller";
import { computed } from "@ember/object";

export default Controller.extend({
  breadcrumbsArray: computed("from", function() {
    return [{ content: "Back to dashboard", url: `/dashboards/${this.from}` }];
  })
});
