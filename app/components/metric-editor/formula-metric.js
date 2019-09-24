import Component from "@ember/component";
import { computed } from "@ember/object";
// import { on } from '@ember/object/evented';
// import { next } from '@ember/runloop';
// import ClickOutsideMixin from 'ember-click-outside/mixin';

export default Component.extend({
  attributeBindings: ["dataId:data-id", "dataName:data-name", "dataType:data-type"],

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
   * Callback when focus is removed
   *
   * @property onRemove
   * @type {Function}
   * @default noop
   * @public
   */
  onBlur() {},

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

  click() {
    this.handleClick(...arguments);
  },

  handleBlur(event) {
    if (this.focused) {
      this.onBlur(event)
    } else {
      return;
    }
  },

  handleClick() {
    let { metricId, onClick } = this.getProperties("onClick");

    if (onClick) {
      onClick(metricId);
    }
  }

});
