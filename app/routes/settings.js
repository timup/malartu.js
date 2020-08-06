import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";
import NotLoggedIn from "malartu-frontend/mixins/notloggedin";

export default Route.extend(NotLoggedIn, {
  ajax: service(),
  model: function () {
    return this.get("ajax")
      .request("/i2/customer/cost")
      .then(
        (r) => {
          return r;
        },
        () => {}
      );
  },
});
