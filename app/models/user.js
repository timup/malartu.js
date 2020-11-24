import Model, { hasMany, belongsTo, attr } from '@ember-data/model';

export default Model.extend({
  email: attr("string"),
  permissions: hasMany("permission"),
  invites: hasMany("invite"),
  customer: belongsTo("customer")
});
