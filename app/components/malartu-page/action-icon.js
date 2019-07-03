import Component from '@ember/component';
import layout from '../../templates/components/malartu-page/action-icon';

export default Component.extend({
  tagName: 'span',
  classNames: ['Malartu-Header-Action__ActionIcon'],

  layout,

  /**
   * The icon to display
   *
   * @property icon
   * @type {String}
   * @default null
   */
  icon: null,
});
