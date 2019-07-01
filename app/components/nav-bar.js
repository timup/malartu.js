import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  windowView: service(),
  tagName: '',
  actions: {
    signOut: function() {
      this.get("user").removeSession();
      window.location = "/";
    },
  }
});
