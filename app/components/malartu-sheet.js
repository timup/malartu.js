import Component from "@ember/component";
import layout from "../templates/components/malartu-sheet";

export default Component.extend({

  layout,

  /**
   Add Event for Escape
  **/
  didInsertElement: function() {
    this._super(...arguments);
    var sheet = this;
    document.onkeyup = function(e) {
      if (e.key == "Escape") {
        sheet.onClose();
      }
    };
  },

  /**
   * Whether the sheet is open or not
   *
   * @property open
   * @type {Boolean}
   * @default false
   * @public
   */
  open: false,

  /**
   * Whether the backdrop is visible/clickable
   *
   * @property open
   * @type {Boolean}
   * @default false
   * @public
   */
  transparentBackdrop: true,

  /**
   * Callback when sheet is closed
   *
   * @property onClose
   * @type {Function}
   * @default noop
   * @public
   */
  onClose() {},

});
