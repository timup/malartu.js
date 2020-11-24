import Model, { hasMany, attr } from '@ember-data/model';
import { memberAction } from "ember-api-actions";

export default Model.extend({
  authorDescription: attr("string"),
  authorLink: attr("string"),
  authorName: attr("string"),
  name: attr("string"),
  slug: attr("string"),
  description: attr("string"),
  imageUrl: attr("string"),
  kind: attr("string"),
  live: attr("boolean"),
  integrations: attr(),
  videoLink: attr("string"),

  dashbards: hasMany("dashboard"),

  build: memberAction({ path: "build", type: "post" })
});
