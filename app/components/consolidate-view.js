import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  editing: [],
  steps: [],
  filter: "",
  showGroupTitles: false,
  didInsertElement: function() {
    this.get("ajax").request("/i2/custom_metrics?consolidate="+this.get("filter")).then((response) => {
      console.log(response);
      this.set("customMetrics", response.custom_metrics);
    }, ()=> {
    });
  },
  actions: {
    addAsCustomMetric: function(metric) {
      var customMetric = {
        name: metric.name,
        function: "eval",
        formula: [
          {
            id: metric.id,
            name: metric.name,
            type: "metric"
          }
        ]
      };
      console.log(customMetric);
      this.save(customMetric)
    },
    addClient: function() {
      this.set("addingClient", !this.get("addingClient"));
    },
    toggleMetricEditing: function(metric) {
      console.log(metric);
      var included = this.get("editing").filter(function(m) {
        return m.id == metric.id && m.type == metric.type;
      })[0];
      console.log(included);
      if(included) {
        this.get("editing").removeObject(included);
      }else{
        this.get("editing").pushObject(metric);
      }
      console.log(this.get("editing"));
    },
    createCustomMetric: function() {
      var customMetric = {
        name: "",
        function: "eval",
        formula: []
      };
      this.save(customMetric);
    },
    forClient: function(client) {
      this.set("editingClient", client);
      this.setSpacerHeight();
    },
    toggleGroupTitles: function() {
      this.set("showGroupTitles", !this.get("showGroupTitles"));
    },
    updateCustomMetric: function(customMetric, forClient, metric) {
      var operator = {name: "+", type: "operator" };
      var formula = [];
      for (var i = 0; i < this.get("clients").length; i++) {
        var client = this.get("clients")[i];
        if(i > 0) { formula.pushObject(operator); }
        if(client.id == forClient.id){
          formula.pushObject({
            id: Number(metric.id),
            name: metric.name,
            type: "metric"
          });
        }else{
          var element = document.getElementById("formula"+client.id+"m"+customMetric.id);
          if(element && Number(element.getAttribute("data-id")) > 0) {
            formula.pushObject({
              id: Number(element.getAttribute("data-id")),
              name: element.getAttribute("data-name"),
              type: "metric"
            });
          }else{
            formula.pushObject({
              name: "0",
              type: "number"
            });
          }
        }
      }
      this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?consolidate="+this.get("filter"), {function: customMetric.function, formula: formula}).then((response) => {
        set(customMetric, "formula", response.custom_metric.formula);
      }, ()=> {
      });
    },
    updateName: function(customMetric) {
      var data = {name: customMetric.name, function: customMetric.function, formula: customMetric.formula}
      this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?consolidate="+this.get("filter"), data).then((response) => {
        set(customMetric, "name", response.custom_metric.name);
      }, ()=> {
      });
    },
  },

  saveMetric: function(customMetricID) {
    console.log(customMetric);
    console.log(formula);
  },
  save: function(customMetric) {
    this.get("ajax").post("/i2/custom_metrics?consolidate="+this.get("filter"), customMetric).then((response) => {
      this.get("customMetrics").pushObject(response.custom_metric);
    }, ()=> {
    });
  },
  setSpacerHeight: function() {
    later((function() {
      var spacer = document.getElementById("addObjectSpacer");
      var addObjects = document.getElementById("dashboardAddObjects");
      if(spacer){
        if(addObjects && addObjects.offsetHeight){
          spacer.style.height = addObjects.offsetHeight + 'px';
        }else{
          spacer.style.height = '10px';
        }
      }
    }), 100);
  },
});
