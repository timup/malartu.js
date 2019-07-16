import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  json: computed("object", function() {
    return JSON.stringify(this.get("object"), null, 2);
  }),
  actions: {
    setJSON: function(text) {
      console.log(text);
    },
  }
});
