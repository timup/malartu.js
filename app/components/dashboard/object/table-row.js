import Component from '@ember/component';

export default Component.extend({
  tagName: "",
  didInsertElement: function() {
    console.log(this.get("children"));
  },
});
