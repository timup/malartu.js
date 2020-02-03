import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Component.extend({
  random: service(),

  pageBreakable: false,

  contentID: computed(function() {
    return this.random.hex(10);
  }),

  actions: {
    onChange: function(text) {
      this.handleChange("text", text.replace(/\n/g, ''));
    },
    onSelect: function() {
      var content = document.getElementById(this.contentID);
      this.handleChange("text", content.innerHTML.replace(/\n/g, ''));
    },
    handleBreakCheck() {
      this.toggleProperty("pageBreak");
      this.handleChange("pageBreak", this.pageBreak);
    }
  }
});
