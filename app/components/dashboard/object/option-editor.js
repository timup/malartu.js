import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set, observer } from '@ember/object';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  random: service(),
  user: service(),
  didInsertElement: function() {
    var editor = this;
    later((function() { editor.sortRows(); }), 200);
  },
  actions: {
    setField: function(field, value) { this.saveField(field, value); },
    setKind: function(value) { this.saveField('kind', value); },
    setName: function(value) { this.saveField('name', value); },
    setPeriod: function(value) { this.saveField('period', value); },
    setIncrement: function(value) { this.saveField('display_increment', value); },
    removeRow: function(id) {
      if(!confirm('Are you sure? This action cannot be undone.')) { return true; } else{
        var sid = this.get("dashboard.sid");
        this.get('ajax').delete('/i2/dashboards/'+sid+'/objects/'+this.get("object.id")+"/rows/"+id).then(() => {
          var row = this.get("object.rows").filter(function(o) {
            return o.id == id;
          })[0];
          if(row) {
            this.get("object.rows").removeObject(row);
          }
        }, () => {
        });
      }

    },
    setRowField: function(id, field, value) { this.saveRowField(id, field, value); },
  },
  saveField: function(field, value) {
    var sid = this.get("dashboard.sid");
    var object = {};
    object[field] = value;
    var data = { object: object };
    var overrides = ["alignment", "barType", "decimalPlaces", "numberType", "showGoal"];
    this.get('ajax').put('/i2/dashboards/'+sid+'/objects/'+this.get("object.id"), data).then((response) => {
      set(this.get("object"), field, response.object[field]);
      this.get("object.rows").map(function(row) {
        var responseRow = response.object.rows.filter(function(r) {
          return r.id == row.id;
        })[0];
        if(responseRow){
          for (var i = 0; i < overrides.length; i++) {
            var field = overrides[i];
            set(row, field, responseRow[field]);
          }
        }
      });
    }, ()=> {
    });
  },
  saveRowField: function(rowID, field, value) {
    var sid = this.get("dashboard.sid");
    var row = {};
    row[field] = value;
    var data = { row: row };
    row = this.get("object.rows").filter(function(r) {
      return r.id == rowID;
    })[0];

    this.get('ajax').put('/i2/dashboards/'+sid+'/objects/'+this.get("object.id")+"/rows/"+rowID, data).then(() => {
      if(row) { set(row, field, value); }
      var overrides = ["alignment", "barType", "chartType", "decimalPlaces", "numberType", "showGoal"];
      if(overrides.includes(field)) {
        set(this.get("object"), "reload", this.get("random").hex(10));
      }
    }, ()=> {
    });
  },
  sortRowsObserver: observer("object.rows", "object", function() { this.sortRows(); }),
  sortRows: function() {
    var sid = this.get("dashboard.sid");
    var objectRows = document.getElementById("objectRows");
    var editor = this;
    if(objectRows){
      Sortable.create(objectRows, {
        animation: 150,
        sort: true,
        onUpdate: function() {
          var rows = document.getElementsByClassName("objectRow");
          var batch = [];
          for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            batch.pushObject({id: row.getAttribute("data-row-id"), order: i + 1});
          }
          var data = { rows: batch };
          editor.get("ajax").put("/i2/dashboards/"+sid+"/objects/"+editor.get("object.id")+"/rows", data).then((response) => {
            set(editor.get("object"), "rows", response.object.rows);
          }, ()=> {
          });
        }
      });
    }
  }
});
