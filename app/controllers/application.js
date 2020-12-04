import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  queryParams: ["newCustomer"],

  user: service(),

  windowView: service(),

  darkBackground: true,

  actions: {
    handleRefresh() {
      this.send("refreshRoute");
    },
  },
});
