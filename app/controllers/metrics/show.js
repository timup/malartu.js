import Controller from "@ember/controller";
import { action, set } from "@ember/object";
import { later } from "@ember/runloop";
import { inject as service } from "@ember/service";

export default class MetricsController extends Controller {
  @service toast;

  @action
  saveMetric() {
    if (this.model.validate()) {
      this.model
        .save()
        .then(() => {
          this.transitionToRoute("metrics");
          this.toast.toast({ message: `Saved metric ${this.model.name}` });
        })
        .catch(this.handleErrors());
    } else {
      this.handleErrors();
      this.model.rollbackAttributes();
    }
  }

  handleErrors() {
    console.log(`handling ${this.model.get("errors.name").length} errors`);

    if (this.model.get("errors.name").length > 0) {
      let error = this.model
        .get("errors.name")
        .map((error) => {
          return this.formatErrors(error);
        })
        .join(", ");
      set(this, "metricNameError", error);
    }
  }

  formatErrors(error) {
    return error.attribute.capitalize() + " " + error.message.join();
  }
}
