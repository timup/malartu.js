import Model, { attr, belongsTo } from "@ember-data/model";
import Validator from "ember-model-validator/mixins/object-validator";

export default class DatumModel extends Model.extend(Validator) {
  @attr("string") value;

  @attr("string") date;

  @attr("string") timeframe;

  @attr("string") metric_id;

  @attr("boolean") user_defined;

  @belongsTo("metric") metric;

  validations = {
    value: {
      presence: true,
    },
    date: {
      presence: true,
    },
    tiimeframe: {
      presence: true,
    },
  };
}
