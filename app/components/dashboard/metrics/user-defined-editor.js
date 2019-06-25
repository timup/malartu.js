import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  editing: false,
  didInsertElement: function() {
    this.get("ajax").request("/i2/user_defined_metrics").then((response) => {
      this.set("user_defined_metrics", response.user_defined_metrics);
    }, ()=> {
    });
  },
  actions: {
    addMetric: function(metric) {
      set(metric, "user_defined", true);
      this.sendAction("addMetric", metric);
    },
    editMetric: function(metric) {
      this.set("editing", true);
      this.set("editingUDM", metric);
    },
    createNew: function() {
      this.set("editing", true);
      this.set("editingUDM", {});
    },
    save: function() {
      var params = {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        aggregate: document.getElementById("aggregate").value,
      };
      if(this.get("editingUDM.id")) {
        this.get("ajax").post("/i2/user_defined_metrics/"+this.get("editingUDM.id"), params).then((response) => {
          console.log(response);
          var udm = this.get("user_defined_metrics").filter(function(u) {
            return u.id == response.user_defined_metric.id;
          })[0];
          if(udm){
            set(udm, "name", response.user_defined_metric.name);
            set(udm, "description", response.user_defined_metric.description);
            set(udm, "agregate", response.user_defined_metric.agregate);
          }
        }, ()=> {
        });
      }else{
        this.get("ajax").post("/i2/user_defined_metrics", params).then((response) => {
          console.log(response);
          this.get("user_defined_metrics").pushObject(response.user_defined_metric);
        }, ()=> {
        });
      }
    },
    setParentType: function(type) { this.sendAction("setType", type); },
    setParentParentType: function(type) { this.sendAction("setParentType", type); },
    stopEditing: function() {
      this.set("editing", false);
      this.set("editingUDM", {});
    },
  }
});
