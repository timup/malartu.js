import Component from '@ember/component';
import { computed, observer, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  editableTable: service(),
  editable: true,
  type: "text",
  tagName: 'div',
  attributeBindings: ["contenteditable", "tabindex"],
  contenteditable: false,
  tabindex: 0,
  classNames: ['subColumn', 'editable'],
  classNameBindings: [
    'editable::MalartuColumn--NonEditable',
    'selected:MalartuColumn--Selected',
    'inSelected:MalartuColumn--InSelected'
  ],

  selected: computed("selectedCell", "editableTable.editing", function() {
    return this.stateId == this.editableTable.editing && this.selectedCell == this.column+","+this.row;
  }),
  inSelected: computed("selectedCells.length", "editableTable.editing", function() {
    return this.stateId == this.editableTable.editing && this.selectedCells.includes(this.column+","+this.row);
  }),
  editing: computed("editingCell", "editableTable.editing", function() {
    return this.stateId == this.editableTable.editing && this.editingCell == this.column+","+this.row;
  }),
  selectedObserver: observer("selected", function() {
    if (this.selected) {
      document.getElementById(this.elementId).focus();
    }
  }),

  actions: {
    change() {
      this.save();
    },
    focusIn() {
      this.edit(this.column, this.row);
      this.selectCell(this.column, this.row);
    },
  },

  edit(c, r) {
    var lastValue = {value: this.value};
    this.set("lastValue", Object.assign({}, lastValue));
    this.editCell(c, r);
  },
  save() {
    this.onUpdate(this.value);
  },
  selectCellWithin(c, r) {
    if(this.selectedCells.length > 1) {
      if(this.selectedCells.includes(c+","+r)) {
        this.selectCell(c, r);
      }else{
        document.getElementById(this.elementId).focus();
        this.editCell(null, null);
      }
    }else{
      this.selectCell(c, r);
    }
  },


  // Key Bindings
  mouseDown(){
    this.onMouseDown(this.column, this.row);
  },
  // mouseOver() { console.log('mouseOver', this.column, this.row); },
  mouseUp(){
    this.onMouseUp(this.column, this.row);
  },

  keyDown(event) {
    if(this.editableTable.editing != this.stateId) { return false; }
    var arrows = [37, 38, 39, 40];
    var setDowns = [16, 17, 91, 93];
    if(event.keyCode == 27){ // Escape
      if(this.editing){
        if(this.lastValue) { set(this, "value", this.lastValue.value); }
        this.editCell(null, null);
        document.getElementById("input"+this.elementId).blur();
        document.getElementById(this.elementId).focus();
      }else{
        this.selectCell(null, null);
      }
      event.preventDefault();
      event.stopPropagation();
    }else if(event.keyCode == 13){ // Enter
      if(this.editing){
        this.editCell(null, null);
        // this.save(); // save - handled by change event
        document.getElementById("input"+this.elementId).blur();
        this.selectCellWithin(this.column, this.row + 1);
      }else if(this.selected){
        this.edit(this.column, this.row);
        document.getElementById("input"+this.elementId).focus();
      }
    }else if(event.keyCode == 9){ // Tab
      if(this.editing){
        this.save(); // save
      }
      document.getElementById("input"+this.elementId).blur();
      this.selectCellWithin(this.column + 1, this.row);
      event.preventDefault();
    }else if(event.keyCode == 8 || event.keyCode == 46){ // Backspace || Delete
      if(!this.editing) { this.deleteSelection(); }
    // TODO: Cross OS (needs windows)
    }else if(event.keyCode == 67 && [91, 93].includes(this.currentDownKey)){ // wehn 'c' is pressed
      this.copySelection();
    // TODO: Cross OS (needs windows)
    }else if(event.keyCode == 86 && [91, 93].includes(this.currentDownKey)){ // wehn 'v' is pressed
      this.pasteSelection();
    }else if(setDowns.includes(event.keyCode)) {
      this.set("currentDownKey", event.keyCode);
      if(event.keyCode == 16) {
        this.onMouseDown(this.column, this.row);
      }
      // noop
    }else if(this.editing){ // when editing

    }else { // not editing
      if(arrows.includes(event.keyCode)){
        if(event.shiftKey){
          // Select the cell moved to
          if(event.keyCode == 37) { this.onMouseUp(this.column - 1, this.row); event.preventDefault(); }
          else if(event.keyCode == 38) { this.onMouseUp(this.column, this.row - 1); event.preventDefault(); }
          else if(event.keyCode == 39) { this.onMouseUp(this.column + 1, this.row); event.preventDefault(); }
          else if(event.keyCode == 40) { this.onMouseUp(this.column, this.row + 1); event.preventDefault(); }
        }else{
          // move to cell
          if(event.keyCode == 37) { this.selectCellWithin(this.column - 1, this.row); event.preventDefault(); }
          else if(event.keyCode == 38) { this.selectCellWithin(this.column, this.row - 1); event.preventDefault(); }
          else if(event.keyCode == 39) { this.selectCellWithin(this.column + 1, this.row); event.preventDefault(); }
          else if(event.keyCode == 40) { this.selectCellWithin(this.column, this.row + 1); event.preventDefault(); }
        }
      } else if(event.keyCode >= 48 && event.keyCode <= 90 && this.editable){
        this.edit(this.column, this.row);
        document.getElementById("input"+this.elementId).value = ''; //String.fromCharCode(event.keyCode);
        document.getElementById("input"+this.elementId).focus();
      }
    }
  },
  keyUp() {
    this.set("currentDownKey", null);
  }
});
