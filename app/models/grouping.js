import Model, { hasMany, attr } from '@ember-data/model';

export default Model.extend({
  name: attr("string"),
  type: attr("string"),
  url: attr("string"),
  customMetrics: hasMany("custom-metric")
});
