import DS from 'ember-data';

const { Model, attr, belongsTo } = DS;

export default Model.extend({
  alert: attr(),
  customer: belongsTo('customer'),
  displayIncrement: attr('string'),
  green: attr('number'),
  metric_uid: attr('string'),
  name: attr('string'),
  operator: attr('string'),
  red: attr('number'),
  rid: attr('string'),
  values_set: attr('boolean'),
});
