import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  user: service(),
  queryParams: ["nextRoute"],
  actions: {
    complete: function() {
      if(this.nextRoute){
        window.location.replace("/"+ decodeURIComponent(this.nextRoute));
      }else{
        window.location.replace("/dashboard");
      }
    },
  }
});
