import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  actions: {
    setAccountFilter: function(filter) {
      this.get("user").setAccountFilter(filter);
    },
  }
});
