import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';

export default Route.extend({
  ajax: service(),
  toast: service(),
  actions: {
    sendInstructions: function() {
      var email = document.getElementById("email").value;
      this.get("ajax").post("/leaf/password/forgot", {email: email}, true).then((r) => {
        this.transitionTo('login');
        this.get('toast').toast({message: "We have sent you password reset intructions. Please check your email"});
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
//       this.get('ajaxer').post('users/password/reset', { email: Ember.$('#userEmail').val() }).then(() => {
//   this.get('flashMessages').success('We have sent you an email with instructions to change your password');
//   Ember.$('#send').html('Send password reset instructions');
// }).catch((err) => {
//   if(err && err.status && err.status === 404) {
//     this.get('flashMessages').success(err.responseJSON.error);
//   }else{
//     this.get('flashMessages').success('Something went wrong. Please try again');
//   }
//   Ember.$('#send').html('Send password reset instructions');
// });
    },
  }
});
