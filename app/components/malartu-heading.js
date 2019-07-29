import Component from '@ember/component';
import layout from '../templates/components/malartu-heading';

/**
 * Malartu heading component.
 * See https://polaris.shopify.com/components/titles-and-text/heading
 *
 * Default inline usage:
 *
 *   {{malartu-heading text="This is a heading"}}
 *
 * Customised block usage (note the use of tagName instead of element - this is an ember thing):
 *
 *   {{#malartu-heading tagName="em"}}
 *     This is an emphasised heading
 *   {{/malartu-heading}}
 */
export default Component.extend({
  tagName: 'h2',

  classNames: ['Malartu-Heading'],

  layout,

  /**
   * The content to display inside the heading
   *
   * This component can be used in block form,
   * in which case the block content will be used
   * instead of `text`
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  text: null,
});
