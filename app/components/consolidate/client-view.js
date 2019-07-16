import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Component.extend({
  ajax: service(),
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
      }
    }, ()=> {
    });
  },
  sortedCustomMetrics: computed("customMetrics", "customMetrics.length", function() {
    var cms = this.get("customMetrics") || [];
    return cms.filter(function(cm) { return cm.top_level; }).sortBy("order");
  }),
  actions: {
    addMetric: function(metric) {
      if(this.get("editingCustomMetric")){
        this.updateCustomMetric(this.get("editingCustomMetric"), this.get("client"), metric);
      }else{
        this.addAsCustomMetric(metric);
      }
    },
    editMetricFor: function(customMetric) {
      this.forClient(this.get("client"));
      this.set("editingCustomMetric", customMetric);
    },
  }
});
