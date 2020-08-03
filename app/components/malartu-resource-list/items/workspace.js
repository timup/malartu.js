import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  actions: {
    onClick() {
      // this.onClick("client_id=" + this.item.id);
    }
  }
});
