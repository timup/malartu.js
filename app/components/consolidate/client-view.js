import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Component.extend({
  ajax: service(),
  random: service(),
  user: service(),
  windowView: service(),
  tagName: "",
  didInsertElement: function() {
    this.get("ajax").request("/i2/schedules?client_id="+this.get("client.id")).then((response) => {
      var schedule = response.schedules.filter(function(s) {
        return s.active && ["xero", "quickbooks", "quickbooks_enterprise"].includes(s.integration);
      })[0];
      if(schedule){
        var params = "client_id="+this.get("client.id")+"&report="+this.get("filter");
        this.set("steps", [{name: this.get("filter"), url: "/i2/"+schedule.integration+"/metrics?"+params}]);
        this.set("schedule", schedule);
        this.get("ajax").request("/i2/"+schedule.integration+"/all?"+params).then((resp) => {
          this.set("allMetrics", resp.metrics.sortBy('name'));
        }, ()=> {
        });
      }
    }, ()=> {
    });
  },
  sortedCustomMetrics: computed("reloadSort", "customMetrics.length", function() {
    var cms = this.get("customMetrics") || [];
    return cms.filter(function(cm) { return cm.top_level; }).sortBy("order");
  }),
  unmapped: computed("customMetrics.length", "allMetrics", "reloadUnmapped", function() {
    if(this.get("customMetrics")){
    var inFormula = this.get("customMetrics")
                        .flatMap(function(cm) {
                          return cm.formula.filter(function(m) {
                            return m.type == "metric";
                          }).map(function(m) {
                            return m.type +":"+ m.id;
                          });
                        });
      var unmapped = (this.get("allMetrics") || []).filter(function(m) {
        return !inFormula.includes("metric:"+ m.id);
      });
      return unmapped;
    }else{
      return [];
    }
  }),
  actions: {
    addMetric: function(metric) {
      if(this.get("editingCustomMetric")){
        this.updateCustomMetric(this.get("editingCustomMetric"), this.get("client"), metric);
      }else{
        this.addAsCustomMetric(metric, this.get("index"));
      }
    },
    editMetricFor: function(customMetric) {
      this.forClient(this.get("client"));
      this.set("showUnmapped", false);
      this.setEditingCM(customMetric);
    },
    stopEditing: function() {
      this.forClient(null);
      this.set("showUnmapped", false);
      this.setEditingCM(null);
    },
    toggleUnmappedMetrics: function() {
      this.forClient(this.get("client"));
      this.set("showUnmapped", !this.get("showUnmapped"));
    },

    // Clear formula metric with a 0
    clearMetric: function(customMetric, index) {
      // this.updateCustomMetric(this.get("editingCustomMetric"), client, metric)
      customMetric.formula.replace(index, 1, [{name: "0", type: "number"}]);
      console.log(customMetric, index);
      this.saveMetric(customMetric);
    },
  }
});
