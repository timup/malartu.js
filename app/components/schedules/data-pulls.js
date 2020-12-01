import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  from: null,
  to: null,
  pulls: [],
  didInsertElement: function () {
    this.fetchPulls();
  },
  fetchPulls: function(from, to) {
    var data;
    if(from && to) { data = "from="+from+"&to="+to; }
    var filter = "";
    if(this.filter && this.filter.length > 0) { filter = "&"+this.filter; }
    return this.ajax.request("/i2/schedules/"+this.get("schedule.integration")+"/pulls?"+data+filter).then((response) => {
      this.set("pulls", response.pulls);
      this.set('to', response.to);
      this.set('from', response.from);
    }, ()=> {
    });
  },
  actions: {
    updatedFrom: function() {
      var value = document.getElementById("dataPullFrom").value;
      this.fetchPulls(value, this.to);
    },
    updatedTo: function() {
      var value = document.getElementById("dataPullTo").value;
      this.fetchPulls(this.from, value);
    },
  }
});
