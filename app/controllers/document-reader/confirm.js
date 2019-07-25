import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { A } from '@ember/array';

const fileUpload = "/assets/images/file-upload.svg";

export default Controller.extend({
  componentService: service(),
  editingRowIndex: null,
  editingCellIndex: null,
  fileUpload,
  actions: {
    // handleCellEdit(args, value) {
    //   console.log(value);
    // },
    handleCellBlur(args, event) {
      this.setEditingTarget(event.target);
      this.updateRows(event.target.value);
    },
    consoleLog(args) {
      // TODO - remove for prod
      console.log(args);
    },
    removeDocument() {
      this.send("resetDocumentReader");
    }
  },
  dates: computed("model.dates", function() {
    return this.get('model.dates');
  }),
  // rows: computed('model.rows.[]', function() {
  //   return this.buildRowsArray(this.model.rows)
  // }),
  columnContentTypes: computed("dates", function() {
    let metricColumnTypes = ["text", "numeric"];
    let dateColumnTypes = this.get("dates").map(() => {
      return "numeric";
    });
    return metricColumnTypes.concat(dateColumnTypes);
  }),
  editableColumns: computed("dates", function() {
    let metricEditableColumns = [false, false];
    let dateEditableColumns = this.get("dates").map(() => {
      return true;
    });
    return metricEditableColumns.concat(dateEditableColumns);
  }),
  headings: computed("dates", function() {
    let metricColumns = ["Metric Title", "Map To Metric"];
    return metricColumns.concat(this.get("dates"));
  }),
  // buildRowsArray: function(rows) {
  //   let self = this;
  //   let rowsArray = rows.map(function(row) {
  //     // adds button to select metric
  //     return self.buildRowArray(row);
  //   });
  //   return rowsArray;
  // },
  // buildRowArray: function(row) {
  //   const context = this.getProperties("actions");
  //   context.row = row;

  //   const buttonTemplate = `{{malartu-button 
  //                       plain=true 
  //                       text="select" 
  //                       onClick=(action "consoleLog" row)
  //                     }}`;
  //   const button = this.componentService.render(buttonTemplate, context);

  //   const cellContent = document.createElement("span");
  //   button.appendTo(cellContent);

  //   row.splice(1, 0, cellContent);
  //   return row;
  // },
  setEditingTarget(target) {
    const targetCellIndex = target.closest("td").cellIndex;
    // subtract out the dom heading row index
    const targetRowIndex = target.closest("tr").rowIndex - 1;

    this.set("editingCellIndex", targetCellIndex);
    this.set("editingRowIndex", targetRowIndex);
  },
  updateRows(value) {
    const cellIndex = this.editingCellIndex;
    const rowIndex = this.editingRowIndex;
    const rows = this.rows
    const row = rows.objectAt(rowIndex)

    row.replaceContent(cellIndex, 1, A([value]))
  }
});
