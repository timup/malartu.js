import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';
import { task, timeout } from "ember-concurrency";

export default Mixin.create({
  ajax: service(),
  editableTable: service(),
  random: service(),
  toast: service(),
  selectedCell: "",
  selectedCells: [],
  updates: [],
  editingCell: "",
  /**
   * Actions
   *
   *
   *
 */
  actions: {
    cellClicked(column, row) {
      this.set("selectedCell", column+","+row);
    },
    copySelection() {
      var latest;
      var component = this;
      var values = this.selectedCells.map(function(cell) {
        cell = cell.split(",");
        var x = Number(cell[0]);
        var y = Number(cell[1]);
        var sep = "\t";
        if(latest != null){
          if(latest < y) {
            latest = y;
            sep = "\n";
          }
        }else{
          latest = y;
        }
        return [sep, component.value(x, y)];
      }).flatten();
      values.shift();
      navigator.clipboard.writeText(values.join("")).then(function() {
        /* clipboard successfully set */
      }, function() {
        /* clipboard write failed */
      });
    },
    clickedRow(row){
      set(row, "showChildren", !row.showChildren);
    },
    editFormula(row) {
      this.editRowFormula(row.id);
    },
    deleteSelection() {
      for (var i = 0; i < this.selectedCells.length; i++) {
        var cell = this.selectedCells[i].split(",");
        var x = Number(cell[0]);
        var y = Number(cell[1]);
        var row = this.object.rows[y];
        if(!row.formula) { this.setValue(x, y, "0.0"); }
        this.send("updateValue", x, y, 0.0);
      }
    },
    editCell(column, row) {
      this.set("editingCell", column+","+row);
    },
    pasteSelection() {
      navigator.clipboard.readText().then(text => {
        var rows = text.split("\n");
        var cells = rows.map(function(r) { return r.split("\t"); });
        if(this.selectedCells.length > 0){
          var cell, x, y, objectRow;
          // Copying one value to all selection
          if(cells.length == 1 && cells[0].length == 1) {
            for (var a = 0; a < this.selectedCells.length; a++) {
              cell = this.selectedCells[a].split(",");
              x = Number(cell[0]);
              y = Number(cell[1]);
              objectRow = this.object.rows[y];
              if(!objectRow.formula) {
                this.setValue(x, y, cells[0][0]);
                this.send("updateValue", x, y, cells[0][0]);
              }
            }
          }else{
            var start = this.selectedCells[0].split(",");
            x = Number(start[0]);
            y = Number(start[1]);
            objectRow = this.object.rows[y];
            for (var i = 0; i < cells.length; i++) {
              var row = cells[i];
              for (var j = 0; j < row.length; j++) {
                cell = row[j];
                if(!objectRow.formula) {
                  this.setValue(x + j, y + i, cell);
                  this.send("updateValue", x + j, y + i, cell);
                }
              }
            }
          }
        }
      });
    },
    selectCell(column, row) {
      this.set("selectedCell", column+","+row);
      if (this.selectedCells.length == 1) { // if only one selection move with select
        this.set("selectedCells", [column+","+row]);
      }
      // Clear Selection
      if(column == null && row == null) {
        this.set("selectedCells", []);
        document.activeElement.blur();
      }
      this.editableTable.edit(this.elementId || this.uniqueId);
    },

    onMouseUp(column, row) {
      if(this.selecting){
        var c = Number(this.selecting.split(",")[0]);
        var r = Number(this.selecting.split(",")[1]);
        if(row != r || column != c) {
          var rows = [r, row].sort(function(a, b){return a-b; });
          var columns = [c, column].sort(function(a, b){return a-b; });

          var component = this;
          var cells = component.allIn(rows[0], rows[1]).map(function(r) {
            return component.allIn(columns[0], columns[1]).map(function(c) {
              return c+","+r;
            });
          });
          this.set("selectedCells", cells.flatten());
        }else{
          this.set("selectedCells", [c+","+r]);
        }
        this.set("selectedCell", c+","+r);
        this.send("selectCell", column, row)
        this.editableTable.edit(this.elementId || this.uniqueId);
      }
      // this.set("selecting", null);
    },
    onMouseDown(column, row) {
      this.set("selecting", column+","+row);
    },

    updateValue(x, y, value) {
      var metric = this.metric(y);
      metric.date = this.date(x, y);
      metric.value = value;
      var component = this;
      component.updates.pushObject(metric);
      component.get("saveUpdates").perform();
    },

    getMetrics(filter) { this.getMetrics(filter); },
  },

  /**
   * Functions
   *
   *
   *
  */
  allIn(a, b) {
    var ans = [];
    for (let i = a; i <= b; i++) {
      ans.push(i);
    }
    return ans;
  },

  saveUpdates: task(function *() {
    var updates = this.updates;
    yield timeout(2000);
    this.get('sendUpdates').perform(updates);
  }).restartable(),
  sendUpdates: task(function *(updates) {
    // Set the timeframe
    var timeframe = "month";
    if(this.object.display_increment == "day") { timeframe = "day"; }

    yield this.ajax.put("/i2/dashboards/"+this.dashboard.sid+"/metrics/data", {metrics: updates, timeframe: timeframe}).then((r) => {
      this.set("updates", []);
      this.fetchMetricsUpdates.perform(this.object.id);
    }, (e)=> {
      this.toast.toast({response: e});
    });
  }).keepLatest(),

  fetchMetricsUpdates: task(function *(id) {
    yield timeout(900);
    this.getMetrics(id);
  }).restartable(),

});
