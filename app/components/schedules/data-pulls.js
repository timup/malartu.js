import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  from: null,
  to: null,
  pulls: [],
  didInsertElement: function () {
    this.fetchPulls();

  },
  fetchPulls: function(from, to) {
    console.log(from, to);
    var data = "";
    if(from && to) { data = "?from="+from+"&to="+to; }
    console.log(data);
    return this.get("ajax").request("/i2/schedules/"+this.get("schedule.integration")+"/pulls"+data).then((response) => {
      console.log(response);
      this.get("pulls").pushObjects(response.pulls);
      this.set('to', response.to);
      this.set('from', response.from);
    }, ()=> {
    });
  },
  actions: {
    updatedFrom: function() {
      var value = document.getElementById("dataPullFrom").value;
      this.fetchPulls(value, this.get("to"));
    },
    updatedTo: function() {
      var value = document.getElementById("dataPullTo").value;
      this.fetchPulls(this.get("from"), value);
    },
  }
});
