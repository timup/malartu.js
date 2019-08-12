import DS from 'ember-data';

const { Model, attr, belongsTo } = DS;

export default Model.extend({
  sid: attr('string'),
  extension: attr('string'),
  correct: attr('boolean'),
  submitted: attr('boolean'),
  fileUploadedAt: attr('date'),
  metricsUploadedAt: attr('date'),
  status: attr('string'),
  config: attr(),
  metricData: attr(),
  dates: attr(),
  rows: attr(),
  customer: belongsTo('customer'),
  createdAt: attr('date'),
  updatedAt: attr('date')
});
