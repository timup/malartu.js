import DS from 'ember-data';
const { Model, attr, belongsTo } = DS;

export default Model.extend({
  custom: attr("boolean"),
  formula: attr(),
  formulaString: attr("string"),
  function: attr("string"),
  name: attr("string"),
  order: attr("number"),
  topLevel: attr("boolean"),
  type: attr("string"),
  // grouping: belongsTo("grouping")
});