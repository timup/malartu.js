import Component from '@ember/component';

import layout from '../templates/components/malartu-tooltip';

const getUniqueID = createUniqueIDFactory('TooltipContent');

export default Component.extend({
  tagName: '',

  layout,

  /**
   * The content to display inside the popover
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  text: null,

  /**
   * Show or hide the Popover
   *
   * TODO: not implemented
   *
   * @property active
   * @type {Boolean}
   * @default false
   * @public
   */
  active: false,

});
