import Component from '@ember/component';

export default Component.extend({
  tagName: 'div',
  attributeBindings: ['classNameBindings'],
  actions: {
    boldText: function() {
      document.execCommand('bold',false,null);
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
    heading: function(number) {
      var selection = window.getSelection();
      var range = selection.getRangeAt(0);

      var heading;
      if((selection.focusNode.parentNode.localName && selection.focusNode.parentNode.localName[0] == "h") ||
          (selection.focusNode.localName && selection.focusNode.localName[0] == "h")){
        heading = document.createElement("div");
        heading.innerHTML = range.toString();
        var existingH = selection.focusNode.parentNode;
        if(selection.focusNode.localName && selection.focusNode.localName[0] == "h") { existingH = selection.focusNode; }
        range.selectNode(existingH);
        range.deleteContents();
      }else{
        heading = document.createElement("h"+number);
        heading.innerHTML = range.toString();
      }
      range.deleteContents();
      range.insertNode(heading);
      range.selectNode(heading);
      selection.extend(heading);
      this.handleSelect();
    },
    list: function(tag) {
      var selection = window.getSelection();
      var range = selection.getRangeAt(0);
      // Create HTML element
      var list = document.createElement(tag);
      // Create <li></li>
      var li = document.createElement("li");
      li.innerHTML = range.toString();
      list.appendChild(li); // add to list

      // Add to selection
      range.deleteContents();
      range.insertNode(list);
      selection.addRange(range);
    },
  }
});
