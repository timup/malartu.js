import Controller from '@ember/controller';
import { computed } from '@ember/object';

export default Controller.extend({
  init() {
    this._super(...arguments);
    console.log(this)
  },
  actions: {
    testAction(args, value, id) {
      console.log('test fired');
    }
  },
  dates: computed('model.dates', function() {
    return this.model.dates
  }),
  rows: computed('model.rows', function() {
    return this.model.rows.map(function(row) {
      // Adds suggested metric as duplicate metric title, suggested should come from back end
      row.splice(1, 0, row[0])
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
});
