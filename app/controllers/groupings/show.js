import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed, set } from '@ember/object';

export default Controller.extend({
  windowView: service(),

  editing: [],

  metricsInGroup: computed("editing.{@each,@each.formula.@each}", function() {
    if (this.editing[0]){
      return (this.editing[0].formula || []).map(function(f) {
        return f.type + ":" + f.id;
      });
    }else{
      return null;
    }
  }),

  topCustomMetrics: computed("model.grouping.value.customMetrics", function() {
    var cms = this.get("model.grouping.value.customMetrics") || [];
    return cms.filter(function(cm) { return cm.topLevel; }).sortBy("order");
  }),

  actions: {
    addMetricToGroup() {
      console.log("add metric to group")
    }
  }
});
