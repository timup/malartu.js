import Controller from '@ember/controller';
import { observer } from '@ember/object';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  user: service(),
  disabled: true,
  queryParams: ['to'],
  agreeO: observer("agree", function() {
    this.send("verify");
  }),
  actions: {
    verify: function() {
      var email = document.getElementById("email");
      var password = document.getElementById("password");
      var passwordC = document.getElementById("password_confirmation");

      var valid = email && email.value &&
                  password && password.value && password.value.length >= 6 &&
                  passwordC && passwordC.value && passwordC.value.length >= 6 &&
                  passwordC.value == password.value &&
                  this.get("agree");

      this.set("disabled", !valid);
    },
    signUp: function() {
      var data = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        passwordC: document.getElementById("password_confirmation").value
      };
      this.get("ajax").post("/leaf/users", { user: data }, true).then((response) => {
        this.get("user").logIn(response.user);
        if(this.get("to")){
          this.transitionToRoute(this.get("to"));
        }else{
          this.transitionToRoute("dashboard");
        }
      }, ()=> {
      });
    },
  }
});
