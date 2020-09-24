import DS from "ember-data";

const { Model, attr, belongsTo } = DS;

export default Model.extend({
  active: attr("boolean"),
  integration: attr("string"),
  name: attr("string"),
  client_id: attr(),
  customer_id: attr(),
  pull_schedule: attr(),
  pull_time: attr("string"),
  extras: attr(),
  expires_at: attr(),
  timeframes: attr(),
  units: attr(),
  token: attr(),

  client: belongsTo("client"),
});
