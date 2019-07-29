import Component from '@ember/component';
import { set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  tagName: "",
  actions: {
    dropdown: function (child) {
      set(child, "showChildren", !child.showChildren);
    }
  }
});
