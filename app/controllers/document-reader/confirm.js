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
  columnContentTypes: computed('dates', function() {
    let metricColumnTypes = ["text", "text"]
    let dateColumnCount = this.get('dates').length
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
