import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  data: computed("objectData", function() {
    return this.get("objectData");
  }),
  actions: {
    editCell: function(object, row, column) {
      this.editCell({objectID: object.id, rowID: row.id, columnID: column.id});
    },
    stopEditingCell: function() { this.editCell(null); },
  }
});
