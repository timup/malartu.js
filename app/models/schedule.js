import DS from 'ember-data';

const { Model, attr } = DS;

export default Model.extend({
  active: attr("boolean"),
  integration: attr("string"),
  name: attr("string"),
  client_id: attr(),
  customer_id: attr(),
  pull_schedule: attr()
});
