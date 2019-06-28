import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  steps: [{name: "Data", url: "/i2/dashboard/elements/data"}],
  actions: {
    add: function(type) { this.set("adding", type); },
    stopAdding: function() { this.set("adding", null); },
    addMetricInto: function(metric) {
      if(metric.user_defined){
        this.get("editingMetric.formula").pushObject(metric);
      }else if(metric.custom){
        this.get("editingMetric.formula").pushObject(metric);
      }else{
        this.get("editingMetric.formula").pushObject(metric);
      }
    },
    addNumber: function() {
      var number = document.getElementById("CMnumber").value;
      this.get("editingMetric.formula").pushObject({type: "number", name: number});
      this.send("stopAdding");
    },
    addOperator: function(operator) {
      this.get("editingMetric.formula").pushObject({type: "operator", name: operator});
      this.send("stopAdding");
    },
    /////////////////////////////

    // Save Function
    save: function() {
      if(this.get("editingMetric.user_defined")) {
        this.saveUDM();
      }else if(this.get("editingMetric.custom")){
        this.saveCustom();

      }
    }
  },

  saveCustom: function() {
    this.set("editingMetric.name", document.getElementById("CMname").value);
    if(this.get("editingMetric.id")){
      this.get("ajax").put("/i2/custom_metrics/"+this.get("editingMetric.id"), this.get("editingMetric")).then((response) => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }else{
      this.get("ajax").post("/i2/custom_metrics", this.get("editingMetric")).then((response) => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }
  },
  saveUDM: function() {
    var params = {
      name: document.getElementById("name").value,
      description: document.getElementById("description").value,
      aggregate: document.getElementById("aggregate").value,
    };
    if(this.get("editingMetric.id")) {
      this.get("ajax").put("/i2/user_defined_metrics/"+this.get("editingMetric.id"), params).then((response) => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }else{
      this.get("ajax").post("/i2/user_defined_metrics", params).then((response) => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }
  },
});
