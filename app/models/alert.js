import Model, { belongsTo, attr } from '@ember-data/model';

export default Model.extend({
  goal: belongsTo("goal"),
  name: attr("string"),
  delivery: attr("string"),
  identifier: attr("string"),
  confirmedAt: attr("date")
});
