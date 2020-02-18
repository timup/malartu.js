import Component from '@ember/component';

export default Component.extend({
  tagName: "ul",
  
  classNames: ["Malartu-Tabs__List"],

  foucsIndex: null,

  disclosureTabs: null,

  /**
   * Callback when list is clicked
   *
   * @property onClick
   * @public
   * @type {Function}
   * @default no-op
   */
  onClick() {},

  /**
   * Callback when list is key pressed
   *
   * @property onClick
   * @public
   * @type {Function}
   * @default no-op
   */
  onKeyPress() {},

  actions: {
    handleClick(tabID) {
      this.onClick(tabID);
    },

    handleKeyPress(event) {
      this.onKeyPress(event)
    }
  },

  handleKeyDown(event) {
    const {key} = event;

    if (
      key === 'ArrowUp' ||
      key === 'ArrowDown' ||
      key === 'ArrowLeft' ||
      key === 'ArrowRight'
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
});
