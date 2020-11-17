import Controller from "@ember/controller";
import { inject as service } from "@ember/service";

export default Controller.extend({
  ajax: service(),
  toast: service(),
  user: service(),
  disabled: true,
  queryParams: ["to", "email"],
  // agreeO: observer("agree", function() {
  //   this.send("verify");
  // }),
  actions: {
    verify: function () {
      var email = document.getElementById("email");
      var password = document.getElementById("password");
      var passwordC = document.getElementById("password_confirmation");
      var firstName = document.getElementById("first_name");
      var lastName = document.getElementById("last_name");

      var valid =
        email &&
        email.value &&
        password &&
        password.value &&
        password.value.length >= 6 &&
        passwordC &&
        passwordC.value &&
        passwordC.value.length >= 6 &&
        firstName &&
        firstName.value &&
        firstName.value.length >= 0 &&
        lastName &&
        lastName.value &&
        lastName.value.length >= 0;
      // this.get("agree");

      this.set("disabled", !valid);
    },
    signUp: function () {
      var data = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        passwordC: document.getElementById("password_confirmation").value,
        first_name: document.getElementById("first_name").value,
        last_name: document.getElementById("last_name").value,
      };
      this.set("loading", true);
      this.get("ajax")
        .post("/leaf/users", { user: data }, true)
        .then(
          (response) => {
            this.get("user").logIn(response.user);
            this.set("loading", false);
            if (this.get("to")) {
              this.transitionToRoute(this.get("to"));
            } else if (response.user.customer_id) {
              this.transitionToRoute("dashboard");
            } else {
              this.transitionToRoute("setup");
            }
          },
          (e) => {
            this.set("loading", false);
            this.get("toast").toast({ response: e });
          }
        );
    },
  },
});
