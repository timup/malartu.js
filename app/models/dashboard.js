import DS from "ember-data";
const { Model, attr, belongsTo } = DS;

export default Model.extend({
  createdAt: attr("date"),
  customerId: attr("number"),
  filter: attr("string"),
  name: attr("string"),
  revoked: attr("boolean"),
  sid: attr("string"),
  updatedAt: attr("date"),
  theme: attr(),
  view: attr(),
  cached: attr("boolean"),
  cachedAt: attr("date"),
  template: belongsTo("template")
});
