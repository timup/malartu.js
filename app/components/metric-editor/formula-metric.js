import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  attributeBindings: ["dataId:data-id", "dataName:data-name", "dataType:data-type"],

  classNames: ["formulaMetric"],

  dataId: computed("metricId", function() {
    return this.metricId;
  }),

  dataName: computed("name", function() {
    return this.name;
  }),

  dataType: computed("type", function() {
    return this.type;
  }),

  metricId: null,

  /**
   * The content to display inside the metric.
   *
   * @property name
   * @type {String}
   * @default null
   * @public
   */
  name: null,

  selected: false,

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
   * Callback when removed
   *
   * @property onRemove
   * @type {Function}
   * @default noop
   * @public
   */
  onRemove() {},

  /**
   * Callback when clicked
   *
   * @property onClick
   * @type {Function}
   * @default noop
   * @public
   */
  onClick() {},

  click() {
    this.handleClick();
  },

  handleClick(event) {
    let { metricId, onClick } = this.getProperties("onClick");

    if (onClick) {
      onClick(metricId);
    }
  }
});
