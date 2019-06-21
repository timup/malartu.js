import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  json: computed("object", function() {
    console.log(JSON.stringify(this.get("object"), null, 2));
    return JSON.stringify(this.get("object"), null, 2);
  })
});
