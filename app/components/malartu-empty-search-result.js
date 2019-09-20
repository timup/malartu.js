import Component from '@ember/component';
import layout from '../templates/components/malartu-empty-search-result';

const emptySearchImage = "/assets/images/empty-state/search.svg"

export default Component.extend({
  tagName: '',

  layout,

  emptySearchImage,

  /**
   * @type {String}
   * @default null
   * @property title
   * @public
   */
  title: null,

  /**
   * @type {String}
   * @default null
   * @property description
   * @public
   */
  description: null,

  /**
   * @type {Boolean}
   * @default false
   * @property withIllustration
   * @public
   */
  withIllustration: false,
});
