import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  queryParams: ["to"],

  actions: {
    login: function () {

      // console.log("logging in")

      var email = document.getElementById("email");
      var password = document.getElementById("password");
      if (email && password) {
        this.set("loading", true);
        this.ajax
          .post(
            "/leaf/users/sign_in",
            { user: { email: email.value, password: password.value } },
            true
          )
          .then(
            (response) => {
              this.user.logIn(response.user);
              this.set("loading", false);
              if (this.to) {
                this.transitionToRoute(this.to);
              } else {
                this.transitionToRoute("dashboard");
              }
            },
            (e) => {
              this.toast.toast({ message: e.body.error });
              this.set("loading", false);
            }
          );
      }
    },
  },
});
