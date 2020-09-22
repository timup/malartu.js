import Controller from "@ember/controller";
import { inject as service } from "@ember/service";
import { inject as controller } from "@ember/controller";
import { computed } from "@ember/object";
import { A } from "@ember/array";
import { later } from "@ember/runloop";

const fileUploaded = "/assets/images/uploaded.svg";
const missingDataImage = "/assets/images/rome.svg";

export default Controller.extend({
  ajax: service(),

  componentService: service(),

  parentController: controller("document-reader"),

  addedColumns: 3,

  budgetColumnIndex: 3,

  confirmButtonLoading: false,

  editingRowIndex: null,

  editingCellIndex: null,

  fileUploaded,

  mappedData: null,

  mappingColumnIndex: 2,

  missingDataImage,

  removeColumnIndex: 1,

  showingErrors: false,

  showConfirmSuccessModal: false,

  showDataMissingModal: false,

  showRemoveModal: false,

  actions: {
    addMetric(metric) {
      const rows = this.get("rows");
      const row = rows.objectAt(this.editingRowIndex);

      if (row) {
        const metricKey = row.firstObject;
        // 1. add metric to mapped data
        let newMappedData = this.get("mappedData") || A([]);
        let mappedMetric = {
          data: [],
          metric: {
            budget: this.rowIsBudget(row),
            metric_id: metric.id,
            name: metric.name,
            custom: metric.custom,
            user_defined: metric.user_defined
          },
          title: metricKey
        };

        // check if metric has not been mapped
        if (newMappedData.indexOf(mappedMetric) === -1) {
          // check for key existence
          let match = newMappedData.filter(mapped => {
            return mapped.title === mappedMetric.title;
          });
          if (match.length) {
            // if key replace mapped data
            let index = newMappedData.indexOf(match.firstObject);
            newMappedData[index] = mappedMetric;
          } else {
            // else, push into newMappedData
            newMappedData.push(mappedMetric);
          }
        }
        this.set("mappedData", newMappedData);

        // 2. swap cell for button with metric title
        // TODO - abstract component creation to component service
        const context = this.getProperties("actions");
        context.parentController = this.parentController;
        context.controller = this;
        let newButtonTemplate = `{{malartu-button
                                    icon="tick_minor"
                                    plain=true
                                    text="${metric.name}"
                                    onClick=(action "selectMetric" this)
                                  }}`;
        let newButton = this.componentService.render(
          newButtonTemplate,
          context
        );
        const cellContent = document.createElement("span");
        newButton.appendTo(cellContent);

        // 3. profit
        row.replace(this.mappingColumnIndex, 1, A([cellContent]));
        this.unselectEditedRow();
        this.selectNextRow();
      }
    },

    confirmDocumentData() {
      this.set("confirmButtonLoading", true);
      // validate all metrics mapped
      const valid = this.validateMappedData();
      if (valid) {
        // map to metrics in mappedData
        this.mapRowDataToMetrics();

        console.log(this.mappedData)

        // profit
        this.ajax
          .post(`/i2/documents/${this.model.id}`, { data: this.mappedData })
          .then(() => {
            this.set("confirmButtonLoading", false);
            this.set("showConfirmSuccessModal", true);
          });
      } else {
        this.displayErrors();
        this.set("confirmButtonLoading", false);
      }
    },

    confirmRemoveMetric() {
      this.set("showRemoveModal", false);
      const row = this.getEditingRow();
      this.removeMetricRow(row);
    },

    closeModal() {
      this.set("showConfirmSuccessModal", false);
      this.set("showDataMissingModal", false);
      this.set("showRemoveModal", false);
    },

    dataIncorrect() {
      this.set("showDataMissingModal", true);
    },

    handleBannerDismiss() {
      this.set("showingErrors", false);
    },

    handleBudgetCheck(args, value) {
      this.controller.setEditingTarget(this.element);
      const row = this.controller.getEditingRow();
      const mappedData = this.controller.mappedData;
      if (this.controller.rowIsMapped(row)) {
        const metricKey = row.firstObject;
        const mappedMetric = mappedData.find(mapping => {
          return mapping.title === metricKey;
        });
        mappedMetric.metric.budget = value;
      } else {
        return;
      }
    },

    handleCellBlur(args, event) {
      this.setEditingTarget(event.target);
      this.updateRows(event.target.value);
    },

    markAllBudget() {
      this.markAllRowsBudget();
    },

    removeDocument() {
      this.send("resetDocumentReader");
    },

    removeMetric(target) {
      this.controller.set("showRemoveModal", true);
      this.controller.setEditingTarget(target.element);
    },

    selectMetric(target) {
      // unselect any editing rows
      this.controller.unselectEditedRow();
      // mark the editing target
      this.get("controller").setEditingTarget(target.element);
      // open the metric browser
      this.get("parentController").send("selectMetric");
      // set row as selected
      const row = this.controller.getEditingRowElement();
      this.controller.selectRow(row);
    }
  },

  dates: computed("model.dates", function() {
    return this.get("model.dates");
  }),

  columnContentTypes: computed("dates", function() {
    let metricColumnTypes = ["text", "text", "numeric", "numeric"];
    let dateColumnTypes = this.get("dates").map(() => {
      return "numeric";
    });
    return metricColumnTypes.concat(dateColumnTypes);
  }),

  editableColumns: computed("dates", function() {
    let metricEditableColumns = [false, false, false, false];
    let dateEditableColumns = this.get("dates").map(() => {
      return true;
    });
    return metricEditableColumns.concat(dateEditableColumns);
  }),

  headings: computed("dates", function() {
    let metricColumns = ["Title", "", "Map to metric", "Budget"];
    return metricColumns.concat(this.get("dates"));
  }),

  rowsArray: computed("rows.[]", function() {
    return this.buildRowsArray(this.get("rows"));
  }),

  sizeInKb: computed("model.size", function() {
    return Math.ceil(this.model.size / 1000);
  }),

  suggested: computed("model.suggested", function() {
    return A(this.get("model.suggested"));
  }),

  addSelectButtonToRow(row) {
    const context = this.getProperties("actions");
    context.parentController = this.parentController;
    context.controller = this;
    // Add select metric button to rows array
    const buttonTemplate = `{{malartu-button
                              plain=true
                              text="select"
                              onClick=(action "selectMetric" this)
                            }}`;
    const button = this.componentService.render(buttonTemplate, context);
    const cellContent = document.createElement("span");
    button.appendTo(cellContent);
    row.replace(this.mappingColumnIndex, 1, A([cellContent]));
  },

  allRowsMapped() {
    return this.rowsArray.every(row => {
      return this.rowIsMapped(row);
    });
  },

  buildRowsArray(rows) {
    const self = this;
    if (
      this.get("dates") &&
      rows.length &&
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

  buildRowArray(row) {
    // TODO - abstract component creation to component service
    // Setup appended component context
    const context = this.getProperties("actions");
    context.parentController = this.parentController;
    context.controller = this;

    // Add remove button to rows array
    const removeTemplate = `{{malartu-button
                              icon="delete_major_monotone"
                              plain=true
                              onClick=(action "removeMetric" this)
                            }}`;
    const removeButton = this.componentService.render(removeTemplate, context);
    const removeCellContent = document.createElement("span");
    removeButton.appendTo(removeCellContent);
    row.replace(this.removeColumnIndex, 0, A([removeCellContent]));

    // check for suggested metric
    let mappedMetric;
    let suggestedMetric = this.suggested.filter(metric => {
      return metric.title === row.firstObject;
    }).firstObject;
    
    // add metric if suggested
    if (suggestedMetric.mapped) {
      mappedMetric = suggestedMetric.mapped;
      // add suggested to mappedData
      let newMappedData = this.get("mappedData") || A([]);
      let newMappedMetric = {
        data: [],
        metric: mappedMetric,
        title: row.firstObject
      };
      newMappedData.indexOf(newMappedMetric) === -1
        ? newMappedData.push(newMappedMetric)
        : newMappedData;
      this.set("mappedData", newMappedData);
    }

    // Add select metric button to rows array
    const buttonTemplate = `{{malartu-button
                              ${mappedMetric ? `icon="tick_minor"` : ""}
                              plain=true
                              text="${
                                mappedMetric ? mappedMetric.name : "select"
                              }"
                              onClick=(action "selectMetric" this)
                            }}`;
    const button = this.componentService.render(buttonTemplate, context);
    const cellContent = document.createElement("span");
    button.appendTo(cellContent);
    row.replace(this.mappingColumnIndex, 0, A([cellContent]));
    // Add budget checkbox to rows array
    const checkBoxTemplate = `{{malartu-checkbox checked=${
      mappedMetric ? mappedMetric.budget : false
    } onChange=(action 'handleBudgetCheck' row)}}`;
    const checkBox = this.componentService.render(checkBoxTemplate, context);
    const cellContent2 = document.createElement("span");
    checkBox.appendTo(cellContent2);
    row.replace(this.budgetColumnIndex, 0, A([cellContent2]));
    return row;
  },

  displayErrors() {
    if (this.showingErrors) {
      this.set("showingErrors", false);
      let self = this;
      later(function() {
        self.set("showingErrors", true);
      }, 100);
    } else {
      this.set("showingErrors", true);
    }
  },

  getEditingRow() {
    return this.rowsArray.objectAt(this.editingRowIndex);
  },

  getEditingRowElement() {
    return document.querySelector(".Malartu-DataTable__Table").rows[
      this.editingRowIndex + 1 // plus one to skip the header
    ];
  },

  mapRowDataToMetrics() {
    let self = this;
    this.rowsArray.forEach(row => {
      const metricKey = row.firstObject;
      const metric = this.mappedData.find(metric => {
        return metric.title === metricKey;
      });
      let data = self.dates.map((date, index) => {
        return {
          date: date,
          value: row.objectAt(index + self.addedColumns + 1)
        };
      });
      metric.data = data;
    });
  },

  markAllRowsBudget() {
    const rowsArray = this.rowsArray;
    const self = this;
    rowsArray.forEach(function(row) {
      const context = self.getProperties("actions");
      context.parentController = self.parentController;
      context.controller = self;
      const checkBoxTemplate = `{{malartu-checkbox checked=true onChange=(action 'handleBudgetCheck' row)}}`;
      const checkBox = self.componentService.render(checkBoxTemplate, context);
      const cellContent = document.createElement("span");
      checkBox.appendTo(cellContent);
      row.replaceContent(self.budgetColumnIndex, 1, A([cellContent]));
      self.markRowAsBudget(row);
    });
  },

  markRowAsBudget(row) {
    const mappedData = this.mappedData;
    if (this.rowIsMapped(row)) {
      const metricKey = row.firstObject;
      const mappedMetric = mappedData.find(mapping => {
        return mapping.title === metricKey;
      });
      mappedMetric.metric.budget = true;
    } else {
      return;
    }
  },

  removeMetricRow(row) {
    const rows = this.rows;
    rows.removeObject(row);
    if (this.rowIsMapped(row)) {
      let updatedMappedData = this.mappedData.reject(function(metric) {
        return metric.title == row.firstObject;
      });
      this.set("mappedData", updatedMappedData);
    }
  },

  rowIsBudget(row) {
    const cell = row.objectAt(this.budgetColumnIndex);
    const input = cell.getElementsByTagName("input")[0];
    return input.checked;
  },

  rowIsMapped(row) {
    if (!this.mappedData) {
      return false;
    }
    const metricKey = row.firstObject;
    return this.mappedData.any(metric => {
      return metric.title === metricKey;
    });
  },

  selectRow(row) {
    const context = this.getProperties("actions");
    context.parentController = this.parentController;
    context.controller = this;
    let selectedTemplate = `{{malartu-button plain=true text="..." onClick=(action "selectMetric" this)}}`;
    let selected = this.componentService.render(selectedTemplate, context);
    const cellContent = document.createElement("span");
    selected.appendTo(cellContent);
    this.getEditingRow().replace(this.mappingColumnIndex, 1, A([cellContent]));
    row.classList.add("Malartu-DataTable__TableRow--selected");
  },

  selectNextRow() {
    this.incrementProperty("editingRowIndex");
    const row = this.getEditingRow();
    if (row) {
      if (this.rowIsMapped(row)) {
        this.selectNextRow();
      } else {
        const rowElement = this.getEditingRowElement();
        this.selectRow(rowElement);
      }
    } else {
      this.parentController.set("isMappingMetric", false);
    }
  },

  setEditingTarget(target) {
    const targetCellIndex = target.closest("td").cellIndex;
    const targetRowIndex = target.closest("tr").rowIndex - 1; // subtract out the dom heading row index
    this.set("editingCellIndex", targetCellIndex);
    this.set("editingRowIndex", targetRowIndex);
  },

  validateMappedData() {
    return this.allRowsMapped();
  },

  unselectEditedRow() {
    const row = this.getEditingRow();
    if (row) {
      const rowElement = this.getEditingRowElement();
      rowElement.classList.remove("Malartu-DataTable__TableRow--selected");
      if (this.rowIsMapped(row)) {
        return;
      } else {
        this.addSelectButtonToRow(row);
      }
    } else {
      return;
    }
  },

  updateRows(value) {
    const cellIndex = this.editingCellIndex;
    const rowIndex = this.editingRowIndex;
    const rows = this.rows;
    const row = rows.objectAt(rowIndex);

    row.replaceContent(cellIndex, 1, A([value]));
  }
});
