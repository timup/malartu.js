import Component from '@ember/component';
import layout from '../../templates/components/malartu-list/item';

export default Component.extend({
  tagName: 'li',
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
});
