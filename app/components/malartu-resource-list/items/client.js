import Component from "@ember/component";

export default Component.extend({
  click() {
    let id = this.itemId;
    this.handleClick(id);
  }
});
