import Component from '@ember/component';
import { or } from '@ember/object/computed';
import { computed } from '@ember/object';
import { isPresent } from '@ember/utils';
import { classify } from '@ember/string';
import { handleMouseUpByBlurring } from '../utils/focus';
import layout from '../templates/components/malartu-button';

const SIZES = {
  slim: 'slim',
  medium: 'medium',
  large: 'large',
};
const DEFAULT_SIZE = 'medium';

/**
 * Malartu button component.
 * See https://polaris.shopify.com/components/actions/button
 */
export default Component.extend({
  // Polaris react behaviour is to render an anchor element if a URL is provided,
  // or a button element otherwise. Ember components can't support dynamic tagNames,
  // so we reproduce this behaviour using a dynamic component in block form in our template.
  tagName: '',

  layout,

  /**
   * The content to display inside the button.
   * This component can be used in block form,
   * in which case the block content will be used
   * instead of `text`.
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  text: null,

  /**
   * A destination to link to, rendered in the href attribute of a link
   *
   * @property url
   * @type {String}
   * @default null
   * @public
   */
  url: null,

  /**
   * A unique identifier for the button
   *
   * @property id
   * @type {String}
   * @default null
   * @public
   */
  // eslint-disable-next-line
  id: null,

  /**
   * Provides extra visual weight and identifies the primary action in a set of buttons
   *
   * @property primary
   * @type {Boolean}
   * @default false
   * @public
   */
  primary: false,

  /**
   * Will automatically get focus when the component loads
   *
   * @property autofocus
   * @type {Boolean}
   * @default false
   * @public
   */
  autofocus: false,

  /**
   * Indicates a dangerous or potentially negative action
   *
   * @property destructive
   * @type {Boolean}
   * @default false
   * @public
   */
  destructive: false,

  /**
   * Disables the button, disallowing merchant interaction
   *
   * @property disabled
   * @type {Boolean}
   * @default false
   * @public
   */
  disabled: false,

  /**
   * Replaces button text with a spinner while a background action is being performed
   *
   * @property loading
   * @type {Boolean}
   * @default false
   * @public
   */
  loading: false,

  /**
   * Changes the size of the button, giving it more or less padding
   *
   * @property size
   * @type {String}
   * @default 'medium'
   * @public
   */
  size: DEFAULT_SIZE,

  /**
   * Gives the button a subtle alternative to the default button styling, appropriate for certain backdrops
   *
   * @property outline
   * @type {Boolean}
   * @default false
   * @public
   */
  outline: false,

  /**
   * Allows the button to grow to the width of its container
   *
   * @property fullWidth
   * @type {Boolean}
   * @default false
   * @public
   */
  fullWidth: false,

  /**
   * Displays the button with a disclosure icon
   *
   * @property disclosure
   * @type {Boolean}
   * @default false
   * @public
   */
  disclosure: false,

  /**
   * Allows the button to submit a form
   *
   * @property submit
   * @type {Boolean}
   * @default false
   * @public
   */
  submit: false,

  /**
   * Renders a button that looks like a link
   *
   * @property plain
   * @type {Boolean}
   * @default false
   * @public
   */
  plain: false,

  /**
   * Renders a button pressed
   *
   * @property pressed
   * @type {Boolean}
   * @default false
   * @public
   */
  pressed: false,

  /**
   * Makes `plain` and `outline` Button colors (text, borders, icons) the same as the current text color. Also adds an underline to `plain` Buttons
   *
   * @property monochrome
   * @type {Boolean}
   * @default false
   * @public
   */
  monochrome: false,

  /**
   * Forces url to open in a new tab
   *
   * @property external
   * @type {Boolean}
   * @default false
   * @public
   */
  external: false,

  /**
   * Tells the browser to download the url instead of opening it. Provides a hint for the downloaded filename if it is a string value.
   *
   * @property download
   * @type {String/Boolean}
   * @default null
   * @public
   */
  download: null,

  /**
   * Icon to display to the left of the button content
   *
   * @property icon
   * @type {String|Component}
   * @default null
   * @public
   */
  icon: null,

  /**
   * Visually hidden text for screen readers
   *
   * @property accessibilityLabel
   * @type {String}
   * @default null
   * @public
   */
  accessibilityLabel: null,

  /**
   * Id of the element the button controls
   *
   * @property ariaControls
   * @type {String}
   * @default null
   * @public
   */
  ariaControls: null,

  /**
   * Tells screen reader the controlled element is expanded
   *
   * @property ariaExpanded
   * @type {Boolean}
   * @default false
   * @public
   */
  ariaExpanded: false,

  /**
   * Tells screen reader the element is pressed
   *
   * @property ariaPressed
   * @type {Boolean}
   * @default false
   * @public
   */
  ariaPressed: false,

  /**
   * Callback when clicked
   *
   * @property onClick
   * @type {Function}
   * @default noop
   * @public
   */
  onClick() {},

  /**
   * Callback when button becomes focussed
   *
   * @property onFocus
   * @type {Function}
   * @default noop
   * @public
   */
  onFocus() {},

  /**
   * Callback when focus leaves button
   *
   * @property onBlur
   * @type {Function}
   * @default noop
   * @public
   */
  onBlur() {},

  /**
   * Callback when a keypress event is registered on the button
   *
   * @property onKeyPress
   * @type {Function}
   * @default noop
   * @public
   */
  onKeyPress() {},

  /**
   * Callback when a keyup event is registered on the button
   *
   * @property onKeyUp
   * @type {Function}
   * @default noop
   * @public
   */
  onKeyUp() {},

  /**
   * Callback when a keydown event is registered on the button
   *
   * @property onKeyDown
   * @type {Function}
   * @default noop
   * @public
   */
  onKeyDown() {},

  dataTestId: null,

  handleMouseUpByBlurring,

  isDisabled: or('disabled', 'loading').readOnly(),

  isIconOnly: computed('icon', 'text', function() {
    let { icon, text } = this.getProperties('icon', 'text');

    return icon && text == null;
  }).readOnly(),

  classes: computed(
    'class',
    'autofocus',
    'primary',
    'outline',
    'destructive',
    'isDisabled',
    'loading',
    'plain',
    'pressed',
    'monochrome',
    'size',
    'fullWidth',
    'isIconOnly',
    function() {
      let {
        class: externalClasses,
        autofocus,
        primary,
        outline,
        destructive,
        isDisabled,
        loading,
        plain,
        pressed,
        monochrome,
        size,
        fullWidth,
        isIconOnly,
      } = this.getProperties(
        'class',
        'autofocus',
        'primary',
        'outline',
        'destructive',
        'isDisabled',
        'loading',
        'plain',
        'pressed',
        'monochrome',
        'size',
        'fullWidth',
        'isIconOnly'
      );
      let classes = ['Malartu-Button'];

      if (isPresent(externalClasses)) {
        classes.push(externalClasses);
      }

      if (primary) {
        classes.push('Malartu-Button--primary');
      }

      classes.push('trap');
      if (autofocus) {
        classes.push('is-active');
      }

      if (outline) {
        classes.push('Malartu-Button--outline');
      }

      if (destructive) {
        classes.push('Malartu-Button--destructive');
      }

      if (isDisabled) {
        classes.push('Malartu-Button--disabled');
      }

      if (loading) {
        classes.push('Malartu-Button--loading');
      }

      if (plain) {
        classes.push('Malartu-Button--plain');
      }

      if (pressed) {
        classes.push('Malartu-Button--pressed');
      }

      if (monochrome) {
        classes.push('Malartu-Button--monochrome');
      }

      if (size && size !== DEFAULT_SIZE) {
        size = SIZES[size] || null;
        if (size) {
          classes.push(`Malartu-Button--size${classify(size)}`);
        }
      }

      if (fullWidth) {
        classes.push('Malartu-Button--fullWidth');
      }

      if (isIconOnly) {
        classes.push('Malartu-Button--iconOnly');
      }

      return classes.join(' ');
    }
  ).readOnly(),

  type: computed('submit', function() {
    return this.get('submit') === true ? 'submit' : 'button';
  }).readOnly(),

  ariaExpandedValue: computed('ariaExpanded', function() {
    let ariaExpanded = this.get('ariaExpanded');
    return isPresent(ariaExpanded) ? String(ariaExpanded) : null;
  }).readOnly(),

  ariaPressedValue: computed('ariaPressed', function() {
    let ariaPressed = this.get('ariaPressed');
    return isPresent(ariaPressed) ? String(ariaPressed) : null;
  }).readOnly(),

  actions: {
    /**
     * Helper to invoke passed-in actions without passing the
     * button element's event object as the first parameter.
     */
    invokeMouseAction(actionName) {
      return this.get(actionName)();
    },
  },
});
