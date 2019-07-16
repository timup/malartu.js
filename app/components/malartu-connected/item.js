import Component from '@ember/component';
import { equal } from '@ember/object/computed';
import layout from '../../templates/components/malartu-connected/item';

export default Component.extend({
  classNames: ['Malartu-Connected__Item'],
  classNameBindings: [
    'focused:Malartu-Connected__Item--focused',
    'left:Malartu-Connected__Item--connection',
    'right:Malartu-Connected__Item--connection',
    'primary:Malartu-Connected__Item--primary',
  ],

  layout,

  /**
   * The position of the item.
   *
   * Allowed values: 'left', 'right', or 'primary'
   *
   * @property position
   * @public
   * @type {String}
   * @default null
   */
  position: null,

  /**
   * Whether or not the item is focused.
   *
   * @property focused
   * @private
   * @type {Boolean}
   * @default false
   */
  focused: false,

  left: equal('position', 'left').readOnly(),
  right: equal('position', 'right').readOnly(),
  primary: equal('position', 'primary').readOnly(),

  focusIn() {
    this.set('focused', true);
  },

  focusOut() {
    this.set('focused', false);
  },
});
