import DS from "ember-data";

const { Model, attr, belongsTo } = DS;

export default Model.extend({
  goal: belongsTo("goal"),
  name: attr("string"),
  delivery: attr("string"),
  identifier: attr("string"),
  confirmedAt: attr("date")
});
