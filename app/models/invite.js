import DS from 'ember-data';

const { Model, attr, belongsTo } = DS;

export default Model.extend({
  user: belongsTo("user"),
  complete: attr("boolean"),
  email: attr("string"),
  createdAt: attr("date")
});
