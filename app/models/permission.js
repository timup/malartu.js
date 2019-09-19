import DS from "ember-data";
const { Model, attr, belongsTo } = DS;

export default Model.extend({
  email: attr("string"),
  for_id: belongsTo("user"),
  name: attr("string"),
  view: attr("string")
});
