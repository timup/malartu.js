import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  cache: [],
  didInsertElement: function() {
    this.get("ajax").request("/i2/"+this.get("source")+"/metrics?report="+this.get("report")).then((response) => {
      this.set("metrics", response.metrics);
      this.set("topLevel", response.metrics);
    }, ()=> {
    });
  },
  actions: {
    addMetric: function(metric) {
      this.sendAction("addMetric", {
        column: metric.column,
        filter: metric.filter,
        metric_id: metric.id,
        name: metric.name,
        report: metric.report,
        source: metric.source
      });
    },
    addSection: function(metric) {
      this.sendAction("addMetric", {
        column: metric.column,
        filter: metric.filter,
        metric_id: metric.id,
        name: metric.name,
        report: metric.report,
        source: metric.source,
        section: true
      });
    },
    dropBackTo: function(i) {
      var c = this.get("cache").slice(0, i + 1);
      this.set("cache", c);
      this.set("metrics", c[c.length - 1].metrics);
    },
    showSection: function(metric) {
      var qstring = "report="+this.get("report")+"&metric_id="+metric.id;
      this.get("ajax").request("/i2/"+this.get("source")+"/metrics?"+qstring,).then((response) => {
        this.set("metrics", response.metrics);
        this.get("cache").pushObject({
          metric: metric,
          metrics: response.metrics
        });
      }, ()=> {
      });
    },
    setParentType: function(x) {
      this.sendAction("setType", x);
    },
    setParentSource: function(x) {
      this.sendAction("setSource", x);
    },
    setParentReport: function(x) {
      this.set("cache", []);
      this.set("metrics", this.get("topLevel"));
      this.sendAction("setReport", x);
    },
  }
});
