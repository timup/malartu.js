import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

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
    addMetric: function(metric) {
      set(metric, "metric", true); // metric fireld used only in Custom Metric building
      this.sendAction("addMetric", metric);
    },
    setParentType: function(type) { this.sendAction("setType", type); },
    setParentParentType: function(type) { this.sendAction("setParentType", type); },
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
