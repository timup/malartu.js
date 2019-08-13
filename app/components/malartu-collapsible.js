import Component from '@ember/component';
import { computed } from '@ember/object';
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
   * Assign a unique ID to the collapsible. 
   * For accessibility, pass this ID as the value of the 
   * triggering component’s aria-controls prop.
   *
   * @property id
   * @type {String}
   * @default: "basic-collapsible"
   * @public
   */

  id: "basic-collapsible",

  /**
   * Toggle whether the collapsible is expanded or not.
   *
   * @property open
   * @type {Boolean}
   * @default false
   * @public
   */
  open: false,

  ariaHidden: computed("open", function() {
    return !this.open
  }),
  
});
