import Component from '@ember/component';
import { computed } from '@ember/object';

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

  disclosureWidth: 0,

  containerWidth: Infinity,

  tabWidths: null,

  visibleTabs: null,

  hiddenTabs: null,

  showDisclosure: true,

  tabToFocus: -1,

  hiddenTabToFocus: computed("tabToFocus", function() {
    let hiddenTabs = this.get("hiddenTabs") || [];
    return hiddenTabs.indexOf(this.get("tabToFocus"));
  }),

  actions: {
    handleBlur(event) {

    },

    handleFocus(event) {

    },

    handleKeyDown(event) {

    },

    handleKeyPress(event) {

    },

    handleKeyUp(event) {

    },

    handleTabClick(event) {

    }
  }

});
