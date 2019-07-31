import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  user: service(),
  toast: service(),
  actions: {
    viewNotification: function(itemId) {
      var notification = this.get("model.notifications").filter(function(n) {
        return n.id == itemId;
      })[0];
      if(notification){
        this.user.setAccountFilter(notification.filter);
        this.transitionToRoute(notification.url);
        this.get("ajax").delete("/i2/notifications/"+notification.id).then(() => {
          this.user.addNotification(-1);
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }
    },
  }
});
