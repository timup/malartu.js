import DS from "ember-data";

const { Model, attr } = DS;

export default Model.extend({
  name: attr("string"),
  planId: attr("number"),
  stripeId: attr("string"),
  timezone: attr("string"),
  active: attr("boolean"),
  trialEndAt: attr("date"),
  subdomain: attr("string"),
  themeId: attr("number"),
  createdAt: attr("date"),
  updatedAt: attr("date")
});
