import Component from '@ember/component';
import { computed } from '@ember/object';
import { htmlSafe } from '@ember/string';

export default Component.extend({
  templateDescription: computed("template.description", function() {
    return htmlSafe(this.get("template.description"));
  })
});
