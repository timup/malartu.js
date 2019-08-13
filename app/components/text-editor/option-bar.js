import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Component.extend({
  user: service(),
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
    toggleLink: function() {
      var selection = window.getSelection();
      this.set("showLink", !this.showLink);
      // When text selected, add to title set Range for later
      if(selection.type !== "None"){
        var range = selection.getRangeAt(0);
        if(range.toString().length > 0){
          this.set("linkRange", range);
          later((function() {
            var title = document.getElementById('linkName');
            title.value = range.toString();
          }), 200);
        }else{
          this.set("linkRange", null);
        }
      }
    },
    addLink: function() {
      var title = document.getElementById('linkName').value;
      var href = document.getElementById('linkHREF').value;
      // Set https
      if(!href.includes("http://") && !href.includes("https://")){
        href = "https://"+href;
      }
      // Create Link
      var link = document.createElement('a');
      link.innerHTML = title;
      link.href = href;
      link.setAttribute("target", "_blank");
      // Add in
      var range = this.linkRange;
      // When range exists replace
      if(range){
        range.deleteContents();
        range.insertNode(link);
      }else{
        var content = document.getElementById(this.contentID);
        content.append(link);
      }
      this.handleSelect();
      this.set("showLink", false);
    },
  }
});
