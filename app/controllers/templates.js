import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

const emptyTemplatesImage = "/assets/images/empty-state/under-construction.svg";

export default Controller.extend({
  user: service(),

  emptyTemplatesImage,

  showErrors: false,

  warningMessages: null,

  actions: {
    hideErrors() {
      this.set("showErrors", false);
    },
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
        let { dashboard, warnings } = response;
        if (warnings) {
          let messages = warnings
            .map(function(warning) {
              return `${warning.error.message} - ${warning.error.metric.name}`;
            });
          self.set("warningMessages", messages);
          self.set("showErrors", true);
        } else {
          if (dashboard) {
            self.transitionToRoute("dashboard/show", dashboard.sid);
          }
        }
      });
  }
});
