import DS from "ember-data";
const { Model, attr, hasMany } = DS;

export default Model.extend({
  name: attr("string"),
  type: attr("string"),
  url: attr("string"),
  customMetrics: hasMany("custom-metric")
  // customMetrics: attr("string")
});
