import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  attributeBindings: [
    "dataId:data-id",
    "dataName:data-name",
    "dataType:data-type"
  ],

  classNames: ["formulaMetric"],

  classNameBindings: ["focused"],

  dataId: computed("metricId", function() {
    return this.metricId;
  }),

  dataName: computed("name", function() {
    return this.name;
  }),

  dataType: computed("type", function() {
    return this.type;
  }),

  isEditable: computed("type", function() {
    return ["custom", "user_defined"].includes(this.type);
  }),

  isLastPrior: computed("option", function() {
    return this.option === "prior_1";
  }),

  isBudget: computed("option", function() {
    return this.option === "budget";
  }),

  /**
   * Unique identifier for the metric
   *
   * @property metricId
   * @type {String}
   * @default null
   * @public
   */
  metricId: null,

  /**
   * @property focused
   * @type {Boolean}
   * @default false
   * @private
   */
  focused: false,

  /**
   * The content to display inside the metric.
   *
   * @property name
   * @type {String}
   * @default null
   * @public
   */
  name: null,

  /**
   * The metric type.
   *
   * @property type
   * @type {String}
   * @default null
   * @public
   */
  type: null,

  /**
   * Callback when clicked
   *
   * @property onClick
   * @type {Function}
   * @default noop
   * @public
   */
  onClick() {},

  /**
   * Callback when removed
   *
   * @property onRemove
   * @type {Function}
   * @default noop
   * @public
   */
  onRemove() {},

  handleChange(field, value) {
    this.onChange(field, value);
  }
});
