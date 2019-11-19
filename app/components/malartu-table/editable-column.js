import Component from '@ember/component';
import { computed } from '@ember/object';

export default Component.extend({
  tagName: 'div',
  attributeBindings: ["contenteditable"],
  classNames: ['malartuColumn', 'editable'],
  classNameBindings: [
    'selected:MalartuColumn--Selected'
  ],

  selected: computed("selectedCell", function() {
    return this.selectedCell == this.row+","+this.column;
  }),
  editing: computed("editingCell", function() {
    return this.editingCell == this.row+","+this.column;
  }),

  click() {
    this.onCellClick();
    this.focus();
  },
  keyDown(event) {
    // this.set('shortcutKey', String.fromCharCode(event.keyCode));
  },
  keyPress(event) {
    // this.set('shortcutKey', String.fromCharCode(event.keyCode));
  }
});
