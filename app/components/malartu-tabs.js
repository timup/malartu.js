import Component from '@ember/component';

export default Component.extend({

  /**
  * Index of selected tab
  *
  * @property selected
  * @public
  * @type {Number}
  * @default: null
  */
  selected: null,

  /**
  * List of tabs
  *
  * @property tabs
  * @public
  * @type {Array}
  * @default: null
  */
  tabs: null,

  /**
   * Fit tabs to container
   *
   * @property fitted
   * @public
   * @type {boolean}
   * @default: false
   */
  fitted: false,

  /**
   * Callback when tab is selected
   *
   * @property onSelect
   * @public
   * @type {Function}
   * @default no-op
   */
  onSelect() {},

  actions: {
    
  }

});
