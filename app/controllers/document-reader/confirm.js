import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { A } from "@ember/array";

const fileUpload = "/assets/images/file-upload.svg";

export default Controller.extend({
  componentService: service(),
  addedColumns: 2,
  confirmedData: null,
  editingRowIndex: null,
  editingCellIndex: null,
  fileUpload,
  actions: {
    consoleLog(args) {
      // TODO - remove for prod
      console.log(args);
    },
    handleBudgetCheck(args, value) {
      console.log(value);
    },
    handleCellBlur(args, event) {
      this.setEditingTarget(event.target);
      this.updateRows(event.target.value);
    },
    markAllBudget() {
      console.log('mark all budget')
    },
    removeDocument() {
      this.send("resetDocumentReader");
    }
  },
  dates: computed("model.dates", function() {
    return this.get("model.dates");
  }),
  columnContentTypes: computed("dates", function() {
    let metricColumnTypes = ["text", "numeric", "numeric"];
    let dateColumnTypes = this.get("dates").map(() => {
      return "numeric";
    });
    return metricColumnTypes.concat(dateColumnTypes);
  }),
  editableColumns: computed("dates", function() {
    let metricEditableColumns = [false, false, false];
    let dateEditableColumns = this.get("dates").map(() => {
      return true;
    });
    return metricEditableColumns.concat(dateEditableColumns);
  }),
  headings: computed("dates", function() {
    let metricColumns = ["Title", "Map To", "Budget"];
    return metricColumns.concat(this.get("dates"));
  }),
  rowsArray: computed("rows", function() {
    return this.buildRowsArray(this.get("rows"));
  }),
  buildRowsArray: function(rows) {
    let self = this;
    if (
      rows.firstObject.length >=
      this.get("dates").length + (this.get("addedColumns") + 1)
    ) {
      // prevents adding of additional columns on refresh
      return rows;
    }
    let rowsArray = rows.map(function(row) {
      // adds button to select metric
      return self.buildRowArray(row);
    });
    return rowsArray;
  },
  buildRowArray: function(row) {
    const context = this.getProperties("actions");
    context.row = row;

    const buttonTemplate = `{{malartu-button 
                        plain=true 
                        text="select" 
                        onClick=(action "consoleLog" row)
                      }}`;
    const button = this.componentService.render(buttonTemplate, context);
    const cellContent = document.createElement("span");
    button.appendTo(cellContent);
    row.replace(1, 0, A([cellContent]));

    const checkBoxTemplate = `{{malartu-checkbox onChange=(action 'handleBudgetCheck' row)}}`;
    const checkBox = this.componentService.render(checkBoxTemplate, context);
    const cellContent2 = document.createElement("span");
    checkBox.appendTo(cellContent2);
    row.replace(2, 0, A([cellContent2]));

    return row;
  },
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
    const rows = this.rows;
    const row = rows.objectAt(rowIndex);

    row.replaceContent(cellIndex, 1, A([value]));
  }
});
