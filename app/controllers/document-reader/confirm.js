import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { inject as controller } from "@ember/controller";
import { computed } from "@ember/object";
import { A } from "@ember/array";

const fileUpload = "/assets/images/file-upload.svg";

export default Controller.extend({
  componentService: service(),
  parentController: controller("document-reader"),
  addedColumns: 2,
  budgetColumnIndex: 2,
  confirmedData: null,
  editingRowIndex: null,
  editingCellIndex: null,
  fileUpload,
  mappedData: null,
  mappingColumnIndex: 1,
  actions: {
    addMetric(metric) {
      console.log(metric);
      const rows = this.get("rows");
      const row = rows.objectAt(this.editingRowIndex);
      const metricKey = row.firstObject;

      // 1. add metric to mapped data
      let newMappedData = this.get("mappedData") || A([]);
      let mappedMetric = {
        data: [],
        metric: {
          budget: this.rowIsBudget(row),
          metric_id: metric.id,
          user_defined: metric.user_defined
        },
        title: metric.name
      };
      newMappedData.indexOf(mappedMetric) === -1
        ? newMappedData.push(mappedMetric)
        : newMappedData;

      this.set("mappedData", newMappedData);

      // 2. swap cell for button with metric title
      const context = this.getProperties("actions");
      context.parentController = this.parentController;
      context.childController = this;

      let newButtonTemplate = `{{malartu-button 
                                  plain=true 
                                  text="${metric.name}" 
                                  onClick=(action "selectMetric" this)
                                }}`;
      let newButton = this.componentService.render(newButtonTemplate, context);
      const cellContent = document.createElement("span");
      newButton.appendTo(cellContent);

      // 3. profit
      this.updateRows(cellContent);
      this.parentController.set('isMappingMetric', false)
    },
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
    selectMetric(row) {
      this.get("childController").setEditingTarget(row.element);
      this.get("parentController").send("selectMetric");
    },
    markAllBudget() {
      console.log("mark all budget");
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
    let rowsArray = rows.map(function(row, index) {
      // adds button to select metric
      return self.buildRowArray(row, index);
    });
    return rowsArray;
  },
  buildRowArray: function(row, index) {
    const context = this.getProperties("actions");
    context.parentController = this.parentController;
    context.childController = this;

    const buttonTemplate = `{{malartu-button 
                              plain=true 
                              text="select" 
                              onClick=(action "selectMetric" this)
                            }}
                            <input id="mapped-metric-id-row-${index}" value=false hidden />`;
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
  getRowValueByIndex(row, index) {
    return row.objectAt(index);
  },
  rowIsBudget(row) {
    const cell = row.objectAt(this.budgetColumnIndex);
    const input = cell.getElementsByTagName('input')[0];
    return input.checked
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
