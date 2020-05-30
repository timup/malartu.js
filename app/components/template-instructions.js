import Component from "@ember/component";
import { computed } from '@ember/object';
import { htmlSafe } from '@ember/string';

export default Component.extend({
  classNames: ["Malartu-TemplateInstructions"],

  templateDescription: computed("template.description", function() {
    return htmlSafe(this.get("template.description"));
  }),

  actions: {
    launchGuide() {
      this.onClose();
      this.dashboardIntro();
    }
  }
});
