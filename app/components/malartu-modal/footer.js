import Component from '@ember/component';

export default Component.extend({
  classNames: ['Malartu-Modal-Footer'],

  /**
   * The primary action for the footer
   *
   * @property primaryAction
   * @type {Object}
   * @default null
   * @public
   */
  primaryAction: null,

  /**
   * The secondary actions for the footer
   *
   * @property secondaryActions
   * @type {Array}
   * @default null
   * @public
   */
  secondaryActions: null,
});
