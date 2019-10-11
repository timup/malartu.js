import Component from '@ember/component';
import { computed } from '@ember/object';
import { equal } from '@ember/object/computed';
import { isEmpty } from '@ember/utils';
import { classify } from '@ember/string';
import layout from '../templates/components/malartu-icon';

// TODO: look into importing icons properly.
export default Component.extend({
  tagName: 'span',

  attributeBindings: ['accessibilityLabel:aria-label'],

  classNames: ['Malartu-Icon'],

  classNameBindings: [
    'colorClass',
    'isColored:Malartu-Icon--isColored',
    'backdrop:Malartu-Icon--hasBackdrop',
  ],

  layout,

  /**
   * The FontAwesome icon name
   *
   * @property icon
   * @public
   * @type {string}
   * @default null
   */
  icon: null,

  /**
   * Sets FontAwesome Size Options
   *
   * @property size
   * @public
   * @type {string}
   * @default "1x"
   */
  size: "1x",

  /**
   * Sets FontAwesome Rotation Options
   *
   * @property rotation
   * @public
   * @type {integer}
   * @default 0
   */
  rotation: 0,

  /**
   * Sets FontAwesome Flip Options
   *
   * @property flip
   * @public
   * @type {string}
   * @default null
   */
  flip: null,

  /**
   * Sets FontAwesome Spin Options
   *
   * @property spin
   * @public
   * @type {boolean}
   * @default false
   */
  spin: 0,

  /**
   * Sets the color for the SVG fill
   *
   * @property color
   * @public
   * @type {string}
   * @default null
   */
  color: null,

  /**
   * Show a backdrop behind the icon
   *
   * @property backdrop
   * @public
   * @type {boolean}
   * @default false
   */
  backdrop: false,

  /**
   * Descriptive text to be read to screenreaders
   *
   * @property accessibilityLabel
   * @public
   * @type {string}
   * @default null
   */
  accessibilityLabel: null,

  'data-test-icon': true,

  /**
   * Whether the component should leave space for an icon
   *
   * @property showPlaceholder
   * @private
   * @type {boolean}
   */
  showPlaceholder: equal('source', 'placeholder').readOnly(),

  /**
   * Class to apply to color the icon
   *
   * @property colorClass
   * @private
   * @type {string}
   */
  colorClass: computed('color', function() {
    let color = this.get('color');

    if (isEmpty(color)) {
      return null;
    }

    return `Malartu-Icon--color${classify(color)}`;
  }).readOnly(),

  /**
   * Whether a color has been specified for the icon
   *
   * @property isColored
   * @private
   * @type {boolean}
   */
  isColored: computed('color', function() {
    let color = this.get('color');

    if (isEmpty(color)) {
      return false;
    }

    return color !== 'white';
  }).readOnly(),
});
