import DS from "ember-data";

const { Model, attr, belongsTo, hasMany } = DS;

export default Model.extend({
  alerts: hasMany("alert"),
  customer: belongsTo("customer"),
  displayIncrement: attr("string"),
  green: attr("number"),
  metricUid: attr("string"),
  name: attr("string"),
  operator: attr("string"),
  previousValue: attr("number"),
  red: attr("number"),
  valuesSet: attr("boolean"),
});
