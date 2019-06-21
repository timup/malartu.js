import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  source: null,
  report: null,
  didInsertElement: function() {
    this.get("ajax").request("/i2/schedules").then((response) => {
      this.set("schedules", response.schedules);
    }, ()=> {
    });
  },
  actions: {
    addMetric: function(metric) { this.sendAction("addMetric", metric); },
    setParentType: function() { this.sendAction("setType") },
    setReport: function(report) {
      this.set("report", report);
    },
    setSource: function(source) {
      this.set("source", source);
      this.set("report", null);
      this.get("ajax").request("/i2/"+source+"/reports").then((response) => {
        this.set("reports", response.reports);
      }, ()=> {
      });
    },
  }
});
