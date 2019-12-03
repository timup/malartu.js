import Component from '@ember/component';
import layout from '../../templates/components/malartu-list/icon-item';

export default Component.extend({
  // tagName: '',
  classNames: ['Malartu-List__Item'],

  layout,

  /**
   * The content to display for this list item
   *
   * This component can be used in block form,
   * in which case the block content will be used
   * instead of `text`
   *
   * @property text
   * @type {String}
   * @default null
   */
  text: null,
  /**
   * The icon to display for this list item
   * @property icon
   * @type {String}
   * @default null
   */
  icon: null,
  /**
   * The color for the icon
   * @property color
   * @type {String}
   * @default "sky"
   */
  color: "sky",

  /**
   * Whether the icon has a backdrop
   * @property backdrop
   * @type {Boolean}
   * @default false
   */
  backdrop: false,
});
