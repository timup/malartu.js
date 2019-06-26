import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  user: service(),
  uid: '',
  prev: 29,
  current: 30,
  next: 31,
  type: 'Repull', // Repull or Refresh
  pickBy: 'days', // days or calendar
  didInsertElement: function() {
    this.listener();
  },
  actions: {
    toggle: function() {
      this.set('dropdown', !this.get('dropdown'));
      if(this.get('dropdown')){
        var t = this;
        later((function() { t.listener(); }), 200);
      }
    },
    changeTo: function(by) {
      this.set('pickBy', by);
      var repull = this;
      later((function() { repull.listener(); }), 200);
    },
    numberTo: function(i) {
      if(i <= 365 && i >= 1){
        i = Number(i);
        this.set('prev', i - 1);
        this.set('current', i);
        var input = document.getElementById("day");
        if(input) { input.value = i; }
        this.set('next', i + 1);
      }else if(i > 365){
        this.send('numberTo', 365);
      }else if(i < 1){
        this.send('numberTo', 1);
      }
    },
    numberFromInput: function() {
      var i = Number($('#day').val());
      this.send('numberTo', i);
    },
    requestRepull: function() {
      var type = this.get('type');
      var data;
      if(this.get('pickBy') == 'days'){
        data = { days: this.get('current') };
      }else{
        data = {
          from: document.getElementById('pullStart').value,
          to: document.getElementById('pullEnd').value
        };
      }
      this.get('ajaxer').post('kpi/schedules/'+this.get('uid')+'/'+type.toLowerCase(), data).then((r) => {
        var msg = type + 'ing your data for ' + r.days + ' day(s)';
        this.get('toast').toast({msg: msg});
        this.set('limit', r.limit);
        $('#repullDaysModal.modal').modal('close');
        this.sendAction('finishedRepull');
      }, (err) => {
        if(err.status == 422 && err.responseJSON && err.responseJSON.message){
          this.set('limit', err.responseJSON.limit);
          this.get('toast').toast({msg: err.responseJSON.message, time: 7500});
        }else{
          this.get('toast').toast({respone: err});
        }
      });
    },
  },
  listener: function() {
    var t = this;
    if(document.getElementById("days")){
      document.getElementById("days").addEventListener("wheel", function(w) {
        var i = 1;
        if(w.deltaY < 0) { i = -1; }
        t.send('numberTo', t.get('current') + i);
      });
    }
  },
});
