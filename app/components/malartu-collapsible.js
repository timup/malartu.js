import Component from '@ember/component';
import layout from '../templates/components/malartu-collapsible';

/**
 * Malartu collapsible component.
 * Uses https://github.com/adopted-ember-addons/ember-collapsible-panel
 * 
 * Similar to https://polaris.shopify.com/components/behavior/collapsible
 */
export default Component.extend({
  layout,

  /**
   * Toggle component.
   *
   * @property toggleComponent
   * @type {Component}
   * @default: null
   * @public
   */
  toggleComponent: null,

  /**
   * Forces collapsible to start open
   *
   * @property open
   * @type {Boolean}
   * @default false
   * @public
   */
  open: false,
  
});
