import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  editing: false,
  editingCM: {
    function: "eval",
    formula: []
  },
  didInsertElement: function() {
    this.get("ajax").request("/i2/custom_metrics").then((response) => {
      this.set("custom_metrics", response.custom_metrics);
    }, ()=> {
    });
  },
  actions: {
    addMetric: function(metric) {
      set(metric, "custom", true);
      this.sendAction("addMetric", metric);
    },

    add: function(type) { this.set("adding", type); },
    stopAdding: function() { this.set("adding", null); },
    addMetricInto: function(metric) {
      if(metric.metric){
        this.get("editingCM.formula").pushObject(metric);
      }else if(metric.user_defined){
        this.get("editingCM.formula").pushObject(metric);
      }else if(metric.custom){
        this.get("editingCM.formula").pushObject(metric);
      }
    },
    addNumber: function() {
      var number = document.getElementById("CMnumber").value;
      this.get("editingCM.formula").pushObject({type: "number", name: number});
      this.send("stopAdding");
    },
    addOperator: function(operator) {
      this.get("editingCM.formula").pushObject({type: "operator", name: operator});
      this.send("stopAdding");
    },
    createNew: function() {
      this.set("editing", true);
      this.set("editingCM", {formula: [], function: "eval"});
    },
    editMetric: function(cm) {
      this.get("ajax").request("/i2/custom_metrics/"+cm.id).then((response) => {
        this.set("editingCM", response.custom_metric); this.set("editing", true);
      }, ()=> {
      });
    },
    save: function() {
      this.set("editingCM.name", document.getElementById("CMname").value);
      if(this.get("editingCM.id")){
        this.get("ajax").put("/i2/custom_metrics/"+this.get("editingCM.id"), this.get("editingCM")).then((response) => {
          this.get("custom_metrics").pushObject(response.custom_metric);
        }, ()=> {
        });
      }else{
        this.get("ajax").post("/i2/custom_metrics", this.get("editingCM")).then((response) => {
          this.get("custom_metrics").pushObject(response.custom_metric);
        }, ()=> {
        });
      }
    },
    setParentType: function(type) { this.sendAction("setType", type); },
    setParentParentType: function(type) { this.sendAction("setParentType", type); },
    stopEditing: function() {
      this.set("editing", false);
      this.set("editingCM", {});
    },
  }
});
