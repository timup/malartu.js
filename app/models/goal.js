import DS from "ember-data";

const { Model, attr, belongsTo, hasMany } = DS;

export default Model.extend({
  alerts: hasMany("alert"),
  customer: belongsTo("customer"),
  display_increment: attr("time-period"),
  green: attr("number"),
  metric_uid: attr("string"),
  name: attr("string"),
  operator: attr("string"),
  red: attr("number"),
  values_set: attr("boolean"),
  previousValue: attr("number")
});
