import Component from '@ember/component';
import layout from '../templates/components/malartu-tooltip';

export default Component.extend({
  tagName: '',

  layout,

  /**
   * The content to display inside the tooltip
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  text: null,

  /**
   * Show or hide the tooltip
   *
   * TODO: not implemented
   *
   * @property active
   * @type {Boolean}
   * @default false
   * @public
   */
  active: false,

  /**
   * The side on which to display the tooltip
   *
   * @property position
   * @type {String}
   * @default "top"
   * @public
   */
  position: "top",

});
