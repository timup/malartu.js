import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';
import EditableTable from 'malartu-frontend/mixins/editable-table';

export default Component.extend(EditableTable, {
  dateDisplay: service(),
  user: service(),
  displayRows: [],

  /**
   * Is a forecast table
   *
   * @property forecast
   * @type {Boolean}
   * @default: false
   * @public
   */
  forecast: false,

  data: computed("objectData", function() {
    return this.objectData;
  }),
  nextToObjects: computed("object.{rows.length,period,display_increment}", function() {
    var def = this.object.display_increment;
    if(this.maxRow.nextTo){
      return this.maxRow.nextTo.map(function(nextTo) { return {display_increment: nextTo.display_increment || def}; });
    }else{
      return [{display_increment: def}];
    }
  }),
  objectRows: computed("object.rows.length", function() {
    if(!this.object.topX || this.object.topX <= 0){
      return this.object.rows;
    }else{
      var topX = this.object.topX;
      var objectRows = this.object.rows;
      var rows = this.data.rows.sort(function(r, z) {
        return r.values[0].value - z.values[0].value;
      }).reverse().slice(0, topX).map(function(r) {
        return objectRows.filter(function(oR) {
          return r.id == oR.id;
        })[0];
      });
      return rows;
    }
  }),
  datesFormatted: computed("data", function() {
    var tableView = this;
    return this.get("data.dates").map(function(date){
      return tableView.dateDisplay.dateFor(date, tableView.object);
    });
  }),
  max: computed("object.{rows,updated}", function() {
    var columns = this.get("object.rows").map(function(r) {
      var columns = 1;
      if(r.nextTo) {
        for (var i = 0; i < r.nextTo.length; i++) {
          var nt = r.nextTo[i];
          columns += 1;
          if(nt.variance) { columns += 1; }
          if(nt.variancePercent) { columns += 1; }
        }
      }
      return columns;
    }).sort();
    return columns[columns.length - 1];
  }),
  maxRowIndex: computed("max", function() {
    var columns = this.get("object.rows").map(function(r) {
      var columns = 1;
      if(r.nextTo) {
        for (var i = 0; i < r.nextTo.length; i++) {
          var nt = r.nextTo[i];
          columns += 1;
          if(nt.variance) { columns += 1; }
          if(nt.variancePercent) { columns += 1; }
        }
      }
      return columns;
    });
    var max = this.max;
    return columns.findIndex(function(m) { return m == max; });
  }),
  maxRow: computed("maxRowIndex", function() {
    return this.get("object.rows")[this.maxRowIndex];
  }),
  actions: {
    dropdown(rowID) {
      var row = this.get("object.rows").filter(function(r) {
        return r.id == rowID;
      })[0];
      set(row, "showChildren", !row.showChildren);
    },
    editFormula(row) {
      this.editRowFormula(row.id);
    },
  },

  date(x, y) {
    return this.data.rows[y].values[x].date;
  },
  metric(y) {
    var metric = this.data.rows[y].metric;
    return {
      id: metric.metric_id,
      custom: metric.custom,
      user_defined: metric.user_defined
    };
  },
  setValue(x, y, value) {
    set(this.data.rows[y].values[x], "value", value);
  },
  value(x, y) {
    return this.data.rows[y].values[x].value;
  }







  // keysDown: {},
  //
  // didInsertElement() {
  //   var component = this;
  //   window.addEventListener("keydown", function(e) {
  //     component.keydown(e.keyCode);
  //   });
  //   window.addEventListener("keyup", function(e) {
  //     component.keyup(e.keyCode);
  //   });
  // },
  // willDestroyElement() {
  //   window.onkeydown = null;
  //   window.onkeyup = null;
  // },
  //
  //
  //
  // keyup(code) {
  //   console.log("keyup", code, this);
  //   set(this.keysDown, String(code), false);
  // },
  // keydown(code) {
  //   console.log("keydown", code);
  //   set(this.keysDown, String(code), true);
  // },
});
