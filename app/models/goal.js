import DS from "ember-data";

const { Model, attr, hasMany } = DS;

export default Model.extend({
  alerts: hasMany("alert", { async: true }),
  customerId: attr("number"),
  displayIncrement: attr("string"),
  green: attr("number"),
  metricId: attr("number"),
  name: attr("string"),
  operator: attr("string"),
  previousValue: attr("number"),
  red: attr("number"),
  valuesSet: attr("boolean"),
  userDefined: attr("boolean"),
  custom: attr("boolean")
});
