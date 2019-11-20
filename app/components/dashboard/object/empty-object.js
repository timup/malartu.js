import Component from '@ember/component';

export default Component.extend({
  classNames: ["Malartu-EmptyObject"],
  classNameBindings: [
    "editing:Malartu-EmptyObject--Editing"
  ],

  /**
   * Background Image
   *
   * @property image
   * @public
   * @type {String}
   * @default "/assets/images/empty-state/empty-rectangles.svg"
   */
  image: "/assets/images/empty-state/empty-rectangles.svg",

  /**
   * Object kind
   *
   * @property kind
   * @public
   * @type {String}
   * @default null
   */
  kind: null,
});
