import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  tagName: '',
  toast: service(),
  random: service(),
  actions: {
    toastIt: function() {
      this.get("toast").toast({
        message: this.get("random").hex(20),
        expires: 5000
      });
    },
    removeToast: function(id) {
      this.get("toast").removeToast(id);
    },
  }
});
