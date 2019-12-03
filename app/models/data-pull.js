import DS from "ember-data";

const { Model, attr } = DS;

export default Model.extend({
  schedule_id: attr("number"),
  archived: attr("boolean"),
  batch: attr("string"),
  date: attr("string"),
  timeframe: attr("string"),
  status: attr("string"),
  message: attr("string"),
  updated_at: attr("string"),
});
