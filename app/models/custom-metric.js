import DS from 'ember-data';
const { Model, attr } = DS;

export default Model.extend({
  custom: attr("boolean"),
  formula: attr(),
  formulaString: attr("string"),
  function: attr("string"),
  name: attr("string"),
  order: attr("number"),
  topLevel: attr("boolean"),
  type: attr("string"),
});