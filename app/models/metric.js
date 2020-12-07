import Model, { attr, hasMany } from "@ember-data/model";
import Validator from "ember-model-validator/mixins/object-validator";

export default class MetricModel extends Model.extend(Validator) {
  @attr("string") name;

  @attr("string") description;

  @attr("string") aggregate;

  @hasMany("datum") data;

  get url() {
    return `/metrics/${this.id}`;
  }

  validations = {
    name: {
      presence: true,
    },
  };
}
