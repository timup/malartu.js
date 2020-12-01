import Route from "@ember/routing/route";
import { inject as service } from "@ember/service";

export default Route.extend({
  ajax: service(),

  toast: service(),

  actions: {
    sendInstructions: function () {
      var email = document.getElementById("forgotEmail").value;
      this.ajax
        .post("/leaf/password/forgot", { email: email }, true)
        .then(
          (r) => {
            this.transitionTo("login");
            this.toast.toast({
              message:
                "We have sent you password reset intructions. Please check your email",
            });
          },
          (e) => {
            this.toast.toast({ response: e });
          }
        );
    },
  },
});
