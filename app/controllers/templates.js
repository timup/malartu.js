import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  user: service(),

  emptyTemplatesImage,

  actions: {
    useTemplate(templateId) {
      this.buildTemplate(templateId);
    }
  },

  buildTemplate(templateId) {
    let self = this;
    let template = this.store.peekRecord("template", templateId);

    template
      .build({ client_id: this.user.account.id })
      .then(function(response) {
        console.log(response);
        let { dashboard } = response;
        if (dashboard) {
          self.transitionToRoute("dashboard/show", dashboard.sid);
        }
      });
  }
});
