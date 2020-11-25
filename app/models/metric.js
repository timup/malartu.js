import Model, { attr } from '@ember-data/model';
import Validator from "ember-model-validator/mixins/object-validator";

export default class MetricModel extends Model.extend(Validator) {
  @attr name;

  @attr description;

  get url() {
    return `/metrics/${this.id}`;
  }

  validations = {
    name: {
      presence: true
    }
  };
}