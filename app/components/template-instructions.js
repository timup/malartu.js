import Component from "@ember/component";

export default Component.extend({
  classNames: ["Malartu-TemplateInstructions"],

  actions: {
    launchGuide() {
      this.onClose();
      this.dashboardIntro();
    }
  }
});
