import DS from "ember-data";
import { memberAction } from "ember-api-actions";

const { Model, attr } = DS;

export default Model.extend({
  authorLink: attr("string"),
  authorName: attr("string"),
  name: attr("string"),
  slug: attr("string"),
  description: attr("string"),
  kind: attr("string"),
  live: attr("boolean"),
  integrations: attr(),
  videoLink: attr("string"),

  build: memberAction({ path: "build", type: "post" })
});
