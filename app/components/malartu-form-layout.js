import Component from '@ember/component';
import layout from '../templates/components/malartu-form-layout';
import { wrapChildren } from '../utils/dom';

/**
 * Malartu form layout component.
 * See https://polaris.shopify.com/components/forms/form-layout
 *
 * @component malartu-form-layout
 */
export default Component.extend({
  classNames: ['Malartu-FormLayout'],

  layout,

  /**
   * The content to display inside the layout
   *
   * @property text
   * @type {string}
   * @default null
   * @public
   */
  text: null,

  'data-test-form-layout': true,

  didRender() {
    this._super(...arguments);

    // Wrap each child element that isn't already a group or an item.
    let childrenToWrap = (elems) =>
      [...elems].filter(
        (el) =>
          !el.classList.contains('Malartu-FormLayout__Item') &&
          el.getAttribute('role') !== 'group'
      );

    let nodesToWrap = childrenToWrap(this.element.children);
    var wrapper = document.createElement('div');

    wrapper.classList.add('Malartu-FormLayout__Item');
    wrapper.setAttribute('data-test-form-layout-item', true);
    wrapChildren(nodesToWrap, wrapper);
  },
});
