import Component from '@ember/component';

export default Component.extend({
  actions: {
    boldText: function() {
      document.execCommand('bold',false,null);
      console.log();
      this.handleSelect();
    },
    italicText: function() {
      document.execCommand('italic',false,null);
      this.handleSelect();
    },
    underlineText: function() {
      document.execCommand('underline',false,null);
      this.handleSelect();
    },
  }
});
