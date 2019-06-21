import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  actions: {
    addMetric: function(metric) {
      if(this.get("object")){
        var row = {
          name: metric.name,
          metric: metric
        };
        this.get("object.rows").pushObject(row);
        this.get("ajax").put("/i2/dashboards/"+this.get("dashboard.sid")+"/objects/"+this.get("object.id"), {object: this.get("object")}).then((r) => {
        }, ()=> {
        });
      }
    },
    setType: function(type) {
      this.set("type", type);
    },
    setParentType: function(type) {
      this.sendAction("setType", type);
    },
  }
});
