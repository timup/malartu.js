import Component from '@ember/component';
import { set } from '@ember/object';

export default Component.extend({
  tagName: "",
  actions: {
    dropdown: function (child) {
      set(child, "showChildren", !child.showChildren);
    }
  }
});
