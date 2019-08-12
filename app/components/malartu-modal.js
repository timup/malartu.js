import Component from '@ember/component';
import layout from '../templates/components/malartu-page';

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
   * Replaces modal content with a spinner while a background action is being performed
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
   * @default 'Small'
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
