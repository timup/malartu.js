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
    if(this.get("filter") && this.get("filter").length > 0) { filter = "&"+this.get("filter"); }
    return this.get("ajax").request("/i2/schedules/"+this.get("schedule.integration")+"/pulls?"+data+filter).then((response) => {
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
