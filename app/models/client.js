import DS from "ember-data";
const { Model, attr, hasMany } = DS;

export default Model.extend({
  active: attr(),
  createdAt: attr(),
  customerId: attr(),
  filter: attr(),
  integrations: attr(),
  limits: attr(),
  logo: attr(),
  name: attr(),
  plan: attr(),
  planId: attr(),
  timezone: attr(),
  trial: attr(),
  trialEndAt: attr(),
  updatedAt: attr(),
  week: attr(),

  schedules: hasMany("schedule")
});
