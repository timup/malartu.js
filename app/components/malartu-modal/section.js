import Component from '@ember/component';

export default Component.extend({
  classNames: ['Malartu-Modal-Section'],
  classNameBindings: ['subdued:Malartu-Modal-Section--subdued',
                      'flush:Malartu-Modal-Section--flush'],

  tagName: 'section',
  /**
   * Modal section is flush
   *
   * @property title
   * @public
   * @type {boolean}
   * @default false
   */
  flush: false,

  /**
   * Modal section is subdued
   *
   * @property title
   * @public
   * @type {boolean}
   * @default false
   */
  subdued: false,

});
