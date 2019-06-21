import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  windowView: service(),
  actions: {
    showSection: function(section) {
      this.get("windowView").open("sidebarSubNav");
      this.set('subSection', section);
    }
  }
});
