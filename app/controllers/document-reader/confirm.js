import Controller from '@ember/controller';
import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';
import { htmlSafe } from '@ember/template';
import { getOwner } from '@ember/application';
import { compileTemplate as compile } from '@ember/template-compilation';
import TextField from '../../components/malartu-text-field';
import textFieldtemplate from '../../templates/components/malartu-text-field'

export default Controller.extend({
  textFieldtemplate,
  componentService: service(),
  init() {
    this._super(...arguments);
    console.log(this)
  },
  actions: {
    handleCellEdit(args, value, id) {
      console.log(value);
    },
    consoleLog(args) {
      console.log(args)
    }
  },
  dates: computed('model.dates', function() {
    return this.model.dates
  }),
  rows: computed('model.rows', function() {
    let self = this;
    return self.model.rows.map(function(row) {
      // adds button to select metric
      const template = `{{malartu-button 
                          plain=true 
                          text="select metric" 
                          onClick=(action "consoleLog" row)
                        }}`;
      const context = self.getProperties('actions')
      context.row = row;
      const button = self.componentService.render(template, context);
      const cellContent = document.createElement('span');
      button.appendTo(cellContent)
      row.splice(1, 0, cellContent)
      return row
    })
  }),
  columnContentTypes: computed('dates', function() {
    let metricColumnTypes = ["text", "text"]
    let dateColumnTypes = this.get('dates').map((date) => {return "text"})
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

  }
});
