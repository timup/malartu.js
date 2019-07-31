import Component from '@ember/component';

export default Component.extend({
  attributeBindings: [
    'dataMalartuLayer:data-malartu-layer',
    'dataMalartuOverlay:data-malartu-overlay'
  ],
  classNames: ['Malartu-Modal-Dialog__Container'],
  classNameBindings: [
    'large:Malartu-Modal-Dialog--sizeLarge',
  ],

  /**
   * Modal title
   *
   * @property title
   * @public
   * @type {String}
   * @default null
   */
  title: null,

  /**
   * @private
   */
  dataMalartuLayer: 'true',
  dataMalartuOverlay: 'true',
});
