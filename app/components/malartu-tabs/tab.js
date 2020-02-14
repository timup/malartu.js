import Component from "@ember/component";
import { computed } from "@ember/object";

export default Component.extend({
  tagName: "li",

  classNames: [".Malartu-Tabs__TabContainer"],

  /**
   * tab is focused
   *
   * @property focused
   * @public
   * @type {boolean}
   * @default: false
   */
  focused: false,

  /**
   * sibling tab is focused
   *
   * @property siblingTabHasFocus
   * @public
   * @type {boolean}
   * @default: false
   */
  siblingTabHasFocus: false,

  /**
   * tab is selected
   *
   * @property selected
   * @public
   * @type {boolean}
   * @default: false
   */
  selected: false,

  panelID: null,

  url: null,

  measuring: false,

  accessibilityLabel: null,

  /**
   * Callback when tab is clicked
   *
   * @property onClick
   * @public
   * @type {Function}
   * @default no-op
   */
  onClick() {},

  tabClass: computed("selected", function() {
    let selected = this.get("selected");

    return selected
      ? "Malartu-Tabs__Tab Malartu-Tabs__Tab--selected"
      : "Malartu-Tabs__Tab";
  }),

  actions: {
    handleClick(tabID) {
      this.onClick(tabID);
    }
  }
});
