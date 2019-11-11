import Component from '@ember/component';
import layout from '../templates/components/malartu-modal';

const SIZES = {
  small: 'small',
  medium: 'medium',
  large: 'large',
  full: 'full'
};
const DEFAULT_SIZE = 'medium';

export default Component.extend({
  classNames: ['Malartu-Modal'],

  layout,

  /**
   Add Event for Escape
  **/
  didInsertElement: function () {
    var modal = this;
    document.onkeyup = function(e) {
      if(modal.open && e.key == "Escape"){ modal.onClose(); }
    };
  },

  /**
   * Modal title
   *
   * @property title
   * @public
   * @type {String}
   * @default null
   */
  title: null,

  /**
   * Increases the modal width
   *
   * @property large
   * @type {Boolean}
   * @default false
   * @public
   */
  large: false,

  /**
   * Replaces modal content with a spinner while a background action is being performed
   *
   * @property loading
   * @type {Boolean}
   * @default false
   * @public
   */
  loading: false,

  /**
   * Whether the modal is open or not
   *
   * @property open
   * @type {Boolean}
   * @default false
   * @public
   */
  open: false,

  /**
   * Auto wrap content in section
   *
   * @property sectioned
   * @type {Boolean}
   * @default false
   * @public
   */
  sectioned: false,

  /**
   * Changes the size of the modal
   *
   * @property size
   * @type {String}
   * @default 'medium'
   * @public
   */
  size: DEFAULT_SIZE,

  /**
   * The primary action for the modal
   *
   * @property primaryAction
   * @type {Object}
   * @default null
   * @public
   */
  primaryAction: null,

  /**
   * The secondary actions for the modal
   *
   * @property secondaryActions
   * @type {Array}
   * @default null
   * @public
   */
  secondaryActions: null,

  /**
   * Callback when modal is closed
   *
   * @property onClose
   * @type {Function}
   * @default noop
   * @public
   */
  onClose() {},

});
