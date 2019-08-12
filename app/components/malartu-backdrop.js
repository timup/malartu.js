import Component from '@ember/component';

export default Component.extend({
  classNames: ['Malartu-Backdrop'],
  classNameBindings: ['belowNavigation:Malartu-Backdrop--belowNavigation',
                      'transparent:Malartu-Backdrop--transparent'],

  /**
   * @property belowNavigation
   * @type {Boolean}
   * @default false
   * @public
   */
  belowNavigation: false,

  /**
   * @property transparent
   * @type {Boolean}
   * @default false
   * @public
   */
  transparent: false,

  /**
   * Callback when backdrop is clicked
   *
   * @property onClose
   * @type {Function}
   * @default noop
   * @public
   */
  onClick() {},

});
