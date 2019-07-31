import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  classNames: ['Malartu-Modal-CloseButton'],
  classNameBindings: ['withoutTitle:Malartu-Modal-CloseButton--withoutTitle'],
  /**
   * Modal has title
   *
   * @property title
   * @public
   * @type {boolean}
   * @default false
   */
  title: false,

  withoutTitle: computed('title', function() {
    return !this.title
  })
});
