import Model, { attr } from '@ember-data/model';

export default Model.extend({
  email: attr("string"),
  forId: attr("string"),
  name: attr("string"),
  view: attr("string")
});
