import DS from 'ember-data';

const { Model, attr, belongsTo, hasMany } = DS;

export default Model.extend({
  alerts: hasMany('alert'),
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
