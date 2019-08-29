import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  closeOnSelect: true,
  tagName: '',
  actions: {
    selectDate: function() { this.selectDate(); },
  },
  formatedValue: computed('value', function() {
    var val = this.value;
    if(val){
      var month = Number(val.substr(5,2)) - 1;
      var day = Number(val.substr(8,2));
      var year = Number(val.substr(0,4));
      var date = new Date(year, month, day);
      day = String(date.getDate()).padStart(2, '0');
      month = String(date.getMonth() + 1).padStart(2, '0');
      year = date.getFullYear();
      return `${year}-${month}-${day}`;
    }else{
      return val;
    }
  }),
  didInsertElement: function() {
    var id = this.get('inputID');
    var picker = new Pikaday({
      field: document.getElementById(id),
      format: "YYYY-MM-DD",
      setDefaultDate: false,
      defaultDate: '2018-01-01',
      toString(date) {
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
