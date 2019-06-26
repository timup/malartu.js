import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  closeOnSelect: true,
  tagName: '',
  actions: {
    selectDate: function() { this.sendAction('selectDate'); },
  },
  formatedValue: computed('value', function() {
    var val = this.get('value');
    if(val){
      var month = val.substr(5,2);
      var day = val.substr(8,2);
      var year = val.substr(0,4);
      // Pikday interprets the date one date back bc timezones
      // formatting like this prevents that
      return `${month}/${day}/${year}`;
    }else{
      return val;
    }
  }),
  didInsertElement: function() {
    var id = this.get('inputID');
    var picker = new Pikaday({
      field: document.getElementById(id),
      toString(date) {
        // you should do formatting based on the passed format,
        // but we will just return 'D/M/YYYY' for simplicity
        var day = String(date.getDate()).padStart(2, '0');
        var month = String(date.getMonth() + 1).padStart(2, '0');
        var year = date.getFullYear();
        return `${year}-${month}-${day}`;
      },
      // make sure to reformat date on select
      onSelect: function() {
        var field = document.getElementById(id);
        field.value = picker.toString();
      },
    });
  },
});
