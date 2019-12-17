import DS from "ember-data";

const { Model, attr } = DS;

export default Model.extend({
  name: attr("string"),
  price:  attr("number"),
  limits: attr(),
  client: attr("boolean"),
  consolidate: attr("boolean"),
  trial: attr("number"),
});
