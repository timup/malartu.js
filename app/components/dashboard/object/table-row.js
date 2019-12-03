import Component from '@ember/component';
import EditableTable from 'malartu-frontend/mixins/editable-table';
import { computed, set } from '@ember/object';

export default Component.extend(EditableTable, {
  tagName: "",
  data: computed(function() {
    return {rows: this.children};
  }),
  uniqueId: computed(function() {
    return this.random.hex(10);
  }),

  date(x, y) {
    return this.data.rows[y].values[x][0]
  },
  metric(y) {
    var id = this.data.rows[y].id.split(":");
    return {
      id: Number(id[1]),
      custom: id[0] == "custom",
      user_defined: id[0] == "user_defined"
    };
  },
  setValue(x, y, value) {
    set(this.data.rows[y].values[x], 1, value);
  },
  value(x, y) {
    return this.data.rows[y].values[x][1];
  }

});
