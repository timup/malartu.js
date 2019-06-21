import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  user: service(),
  queryParams: ['to'],
  actions: {
    login: function() {
      var email = document.getElementById("email");
      var password = document.getElementById("password");
      if(email && password) {
        this.get('ajax').post('/users/sign_in', {user: { email: email.value, password: password.value }}, true).then((response) => {
          console.log(response);
          this.get("user").logIn(response.user);
          if(this.get("to")){
            this.transitionToRoute(this.get("to"));
          }else{
            this.transitionToRoute("dashboard");
          }
        }, (error)=> {
          console.warn(error);
        });
      }
    },
  }
});
