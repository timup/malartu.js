import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  toast: service(),
  queryParams: ['reset_password_token'],
  disabled: true,
  actions: {
    reset: function() {
      var password = document.getElementById("password");
      var passwordC = document.getElementById("password_confirmation");
      var data = {
        user: {
          password: password.value,
          password_confirmation: passwordC.value,
          reset_password_token: this.get('reset_password_token')
        }
      };
      this.get("ajax").put("/leaf/password/reset", data, true).then((r) => {
        this.get('toast').toast({message: "Reset your password."});
        this.transitionToRoute("login");
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    verify: function() {
      var password = document.getElementById("password");
      var passwordC = document.getElementById("password_confirmation");
      var valid = password && password.value && password.value.length >= 6 &&
                  passwordC && passwordC.value && passwordC.value.length >= 6 &&
                  passwordC.value == password.value;

      this.set("disabled", !valid);
    },
  }
});
