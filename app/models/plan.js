import Model, { attr } from '@ember-data/model';

export default Model.extend({
  name: attr("string"),
  price:  attr("number"),
  limits: attr(),
  client: attr("boolean"),
  consolidate: attr("boolean"),
  trial: attr("number"),
});
