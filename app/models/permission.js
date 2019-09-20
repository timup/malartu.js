import DS from "ember-data";
const { Model, attr} = DS;

export default Model.extend({
  email: attr("string"),
  forId: attr("string"),
  name: attr("string"),
  view: attr("string")
});
