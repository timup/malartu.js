import Component from '@ember/component';

export default Component.extend({
  tagName: 'div',
	attributeBindings: ['contenteditable'],

  // Variables:
  editable: true,
  isUserTyping: false,
  plaintext: false,

  focusOut: function() {
    var html = document.getElementById(this.elementId);
    if(html.innerHTML.replace(/\n/g, '') !== this.text){
      this.handleChange(html.innerHTML);
    }
  }
});
