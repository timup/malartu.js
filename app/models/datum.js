import Model, { attr, belongsTo } from '@ember-data/model';
import Validator from "ember-model-validator/mixins/object-validator";

export default class DatumModel extends Model.extend(Validator) {
  @attr value;

  @attr date;

  @attr timeframe;

  @attr metric_id;

  @belongsTo('metric') metric;

  validations = {
    value: {
      presence: true
    },
    date: {
      presence: true
    },
    tiimeframe: {
      presence: true
    }
  };
}
