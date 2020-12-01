import Model, { belongsTo, attr } from '@ember-data/model';

export default Model.extend({
  user: belongsTo("user"),
  complete: attr("boolean"),
  email: attr("string"),
  createdAt: attr("date")
});
