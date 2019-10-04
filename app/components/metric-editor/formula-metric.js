import Component from "@ember/component";
import { computed } from "@ember/object";
import { inject as service } from "@ember/service";

export default Component.extend({
  scroller: service(),

  attributeBindings: [
    "dataId:data-id",
    "dataName:data-name",
    "dataType:data-type"
  ],

  classNames: ["formulaMetric"],

  classNameBindings: [
    "focused:formulaMetric--focused",
    "focused::formulaMetric--blurred"
  ],

  dataId: computed("metricId", function() {
    return this.metricId;
  }),

  dataName: computed("name", function() {
    return this.name;
  }),

  dataType: computed("type", function() {
    return this.type;
  }),

  isActual: computed("option", function() {
    return this.option === null;
  }),

  isEditable: computed("type", function() {
    return ["metric", "custom", "user_defined"].includes(this.type);
  }),

  isLastPeriod: computed("option", function() {
    return this.option === "prior_1";
  }),

  isBudget: computed("option", function() {
    return this.option === "budget";
  }),

  /**
   * Set focus on the metric element
   *
   * @property focused
   * @type {Boolean}
   * @default false
   * @public
   */
  focused: false,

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
  },

  didInsertElement() {
    let self = this;
    self._super(...arguments);
    // debugger;

    // if (self.existingMetrics.includes(self.dataId)) {
    //   return;
    // } else {
    // self.element.focus();
    self.scroller.scrollToElement(self.element, {
      container: "dashboardAddObjects"
    });
    self.set("focused", true);
    setTimeout(function() {
      self.set("focused", false);
    }, 2000);
    // }
  }
});
