import Component from "@ember/component";
import layout from "../templates/components/malartu-tooltip";

export default Component.extend({
  tagName: "",

  layout,

  /**
   * Show or hide the tooltip
   *
   * TODO: not implemented
   *
   * @property active
   * @type {Boolean}
   * @default false
   * @public
   */
  active: false,

  /**
   * Delays showing the tooltip by the given number of milliseconds.
   *
   *
   * @property delay
   * @type {Boolean}
   * @default 300
   * @public
   */
  delay: 300,

  /**
   * The side on which to display the tooltip
   *
   * @property position
   * @type {String}
   * @default "top"
   * @public
   */
  position: "top",

  /**
   * Pixels distance from the tooltip trigger
   *
   * @property position
   * @type {String}
   * @default 4
   * @public
   */
  spacing: 4,

  /**
   * The content to display inside the tooltip
   *
   * @property text
   * @type {String}
   * @default null
   * @public
   */
  text: null,

  /**
   * Adds extra class to tooltip.
   *
   * @property text
   * @type {String}
   * @default "Malartu-Tooltip"
   * @public
   */
  tooltipClass: "Malartu-Tooltip"
});
