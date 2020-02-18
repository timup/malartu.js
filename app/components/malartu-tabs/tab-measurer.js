import Component from "@ember/component";
import ResizeAware from "ember-resize/mixins/resize-aware";

export default Component.extend(ResizeAware, {
  // uses ember-ref-modifier to ref template node
  // containerNode: null,

  didInsertElement() {
    this._super(...arguments);
    this.set(
      "containerNode",
      this.element.querySelector("#containerNode-" + this.get("elementId"))
    );
    this.setMeasurements();
  },

  didResize(width, height, event) {
    this.setMeasurements();
  },

  setMeasurements() {
    let containerNode = this.get("containerNode");

    if (!containerNode) {
      return;
    }

    const containerWidth = containerNode.offsetWidth;
    const hiddenTabNodes = containerNode.children;
    const hiddenTabNodesArray = Array.from(hiddenTabNodes);
    const hiddenTabWidths = hiddenTabNodesArray.map(node => {
      return node.getBoundingClientRect().width;
    });
    const disclosureWidth = hiddenTabWidths.pop();

    this.handleMeasurement({
      containerWidth,
      disclosureWidth,
      hiddenTabWidths
    });
  }
});
