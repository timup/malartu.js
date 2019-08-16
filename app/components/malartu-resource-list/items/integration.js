import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  tagName: '',

  // `item` and `itemId` will be passed in by `malartu-resource-list`.
  item: null,
  itemId: null,

  active: computed("activeSchedules.[]", function() {
    // debugger;
    return this.activeSchedules
  }),
});
