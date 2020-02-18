import Component from "@ember/component";

export default Component.extend({
  tagName: "li",

  linkClass: "Malartu-Tabs__Item",

  focused: false,

  focusedNode: null,

  url: null,

  actions: {
    onClick() {},

    setFocusedNode(node) {
      this.set("focusedNode", node);
      const { focusedNode, focused } = this.getProperties(
        "focusedNode",
        "focused"
      );

      if (focusedNode && focusedNode instanceof HTMLElement && focused) {
        focusedNode.focus();
      }
    }
  }
});
