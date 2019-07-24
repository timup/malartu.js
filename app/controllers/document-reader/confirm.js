import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

const fileUpload = "/assets/images/file-upload.svg";

export default Controller.extend({
  componentService: service(),
  editingRowIndex: null,
  editingCellIndex: null,
  fileUpload,
  actions: {
    handleCellEdit(args, value, id) {
      console.log(value);
    },
    handleCellBlur(args, event) {
      console.log(args);
      this.setEditingTarget(event.target);
      this.updateRow(event);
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
    return this.model.dates;
  }),
  rows: computed("model.@each.rows.[]", function() {
    let self = this;
    if (self.model) {
      return self.model.rows.map(function(row) {
        // adds button to select metric
        return self.buildRowArray(row);
      });
    }
  }),
  columnContentTypes: computed("dates", function() {
    let metricColumnTypes = ["text", "text"];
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

    row.splice(1, 0, cellContent);
    return row;
  },
  setEditingTarget(target) {
    // subtract out the dom heading row index
    const targetCellIndex = target.closest("td").cellIndex;
    const targetRowIndex = target.closest("tr").rowIndex - 1;

    this.set("editingCellIndex", targetCellIndex);
    this.set("editingRowIndex", targetRowIndex);
  },
  updateRow(event) {
    const value = event.target.value;
    const cellIndex = this.get("editingCellIndex");
    const rowIndex = this.get("editingRowIndex");

    let document = this.get("model");
    document.rows[rowIndex][cellIndex] = value;
    let newRows = document.rows;

    document.set("rows", newRows);
    document.saveWithoutPersist();
  }
});
