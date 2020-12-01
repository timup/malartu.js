import Model, { attr } from '@ember-data/model';

export default Model.extend({
  schedule_id: attr("number"),
  archived: attr("boolean"),
  batch: attr("string"),
  date: attr("string"),
  timeframe: attr("string"),
  status: attr("string"),
  message: attr(),
  updated_at: attr("string"),
});
