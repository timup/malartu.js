import Component from "@ember/component";

export default Component.extend({
  click() {
    let id = this.get("itemId");
    this.handleClick(id);
  }
});
