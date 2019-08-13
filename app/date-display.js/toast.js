import Service from '@ember/service';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Service.extend({
  random: service(),
  toasts: [],
  toast: function(toast) {
    var defaultDelay = 3000; // ms
    var id = this.get("random").hex(20);
    if(toast.response){
      var response = toast.response;
      console.log(response);
      console.log("TODO: Report", response);
      toast = {
        message: response.body.error || "Something went wrong.",
        delay: defaultDelay,
        id: id
      };
    }else{
      toast = {
        message: toast.message || "",
        delay: toast.delay || defaultDelay,
        id: id
      };
    }
    this.get("toasts").unshiftObject(toast);
    var service = this;
    later((function() {
      service.removeToast(id);
    }), toast.delay || defaultDelay);
  },
  removeToast: function(id) {
    var toast = this.get("toasts").filter(function(t) {
      return t.id == id;
    })[0];
    if(toast){ this.get("toasts").removeObject(toast); }
  },
});
