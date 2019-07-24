import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

const fileUpload = '/assets/images/file-upload.svg';

export default Controller.extend({
  componentService: service(),
  fileUpload,
  actions: {
    handleCellEdit(args, value, id) {
      console.log(value);
    },
    consoleLog(args) {
      console.log(args)
    },
    removeDocument() {
      this.send('resetDocumentReader');
    }
  },
  dates: computed('model.dates', function() {
    return this.model.dates
  }),
  rows: computed('model.rows', function() {
    let self = this;
    if (self.model) {
      return self.model.rows.map(function(row) {
        // adds button to select metric
        return self.buildRowArray(row);
      })
    } 
  }),
  columnContentTypes: computed('dates', function() {
    let metricColumnTypes = ["text", "text"]
    let dateColumnTypes = this.get('dates').map((date) => {return "numeric"})
    return metricColumnTypes.concat(dateColumnTypes)
  }),
  editableColumns: computed('dates', function() {
    let metricEditableColumns = [false, false]
    let dateEditableColumns = this.get('dates').map((date) => {return true})
    return metricEditableColumns.concat(dateEditableColumns)
  }),
  headings: computed('dates', function() {
    let metricColumns = ["Metric Title", "Map To Metric"]
    return metricColumns.concat(this.get('dates'));
  }),
  updateRow: function() {

  },
  buildRowArray: function(row) {
    const context = this.getProperties('actions')
    context.row = row;

    const buttonTemplate = `{{malartu-button 
                        plain=true 
                        text="select" 
                        onClick=(action "consoleLog" row)
                      }}`;
    const button = this.componentService.render(buttonTemplate, context);

    const cellContent = document.createElement('span');
    button.appendTo(cellContent);

    row.splice(1, 0, cellContent);
    return row
  }
});
