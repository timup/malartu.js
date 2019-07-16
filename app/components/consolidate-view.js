import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { computed, set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  random: service(),
  spacer: service(),
  user: service(),
  editing: [],
  steps: [],
  filter: "",
  showGroupTitles: false,
  sortedCustomMetrics: computed("reloadSort", "customMetrics.length", function() {
    var cms = this.get("customMetrics") || [];
    return cms.filter(function(cm) { return cm.top_level; }).sortBy("order");
  }),
  didInsertElement: function() {
    this.get("ajax").request("/i2/custom_metrics?consolidate="+this.get("filter")).then((response) => {
      this.set("customMetrics", response.custom_metrics);
    }, ()=> {
    });
  },
  actions: {
    addAsCustomMetric: function(metric, index) {
      var last = this.get("sortedCustomMetrics").sortBy("order")[this.get("sortedCustomMetrics").length - 1] || {order: 0};
      var formula = [];
      for (var i = 0; i < this.get("clients").length; i++) {
        if(index == i) {
          var client = this.get("clients")[i];
          formula.pushObject({
            id: metric.id,
            name: client.name + " " +metric.name,
            type: "metric"
          });
        }else{
          formula.pushObject({
            name: "0",
            type: "number"
          });
        }
      }
      var customMetric = {
        name: metric.name,
        function: "sum",
        formula: formula,
        order: last.order + 1
      };
      this.create(customMetric);
    },
    addClient: function() {
      this.set("addingClient", !this.get("addingClient"));
    },
    createCustomMetric: function() {
      var last = this.get("sortedCustomMetrics").sortBy("order")[this.get("sortedCustomMetrics").length - 1] || {order: 0};
      var customMetric = {
        name: "",
        function: "sum",
        formula: [],
        order: last.order + 1
      };
      this.create(customMetric);
    },
    forClient: function(client) {
      this.set("editingClient", client);
      this.get("spacer").setHeight();
    },
    // Move Editing metrics into metric
    // metric - can be null for top level
    moveTo: function(metric) {
      // Remove any mappings to it.
      if(metric){
        set(metric, "formula", metric.formula.filter(function(m) {
          return m.type == "custom";
        }));
      }
      for (var i = 0; i < this.get("editing").length; i++) {
        // Which metrics you are adding
        var toAdd = this.get("editing")[i];
        set(toAdd, 'top_level', false);
        // Remove from Parent
        if(toAdd.parentID) {
          var parent = this.get("customMetrics").filter(function(m) {
            return m.id == toAdd.parentID;
          })[0];
          if(parent){
            var without = parent.formula.filter(function(f) {
              return f.id != toAdd.id && f.type == "custom";
            });
            set(parent, "formula", without);
          }
          this.save(parent); // save updated parent
        }
        if(metric){
          // Do not duplicate
          var exiting = metric.formula.filter(function(m) {
            return m.id == toAdd.id && m.type == "custom";
          });
          // Add to formula
          if(exiting.length == 0){
            metric.formula.pushObject(toAdd);
          }
        }else{
          set(toAdd, "top_level", true);
        }
      }
      this.set("editing", []);
      if(metric) { this.save(metric); }
      this.set("reloadSort", this.get("random").hex(10));
    },
    moveUp: function(metric) {
      var currentOrder = metric.order;
      if(metric.order > 1){
        var before = this.get("sortedCustomMetrics")[currentOrder - 2];
        if(before) {
          set(metric, "order", currentOrder - 1);
          this.save(metric);
          set(before, "order", currentOrder);
          this.save(before);
        }
        this.set("reloadSort", this.get("random").hex(10));
      }
    },
    moveDown: function(metric) {
      var currentOrder = metric.order;
      var next = this.get("sortedCustomMetrics")[currentOrder];
      if(next) {
        set(metric, "order", currentOrder + 1);
        this.save(metric);
        set(next, "order", currentOrder);
        this.save(next);
        this.set("reloadSort", this.get("random").hex(10));
      }
    },
    toggleGroupTitles: function() {
      this.set("showGroupTitles", !this.get("showGroupTitles"));
    },
    toggleMetricEditing: function(metric) {
      var included = this.get("editing").filter(function(m) {
        return m.id == metric.id && m.type == metric.type;
      })[0];
      if(included) {
        this.get("editing").removeObject(included);
      }else{
        this.get("editing").pushObject(metric);
      }
    },
    updateCustomMetric: function(customMetric, forClient, metric) {
      var formula = [];
      for (var i = 0; i < this.get("clients").length; i++) {
        var client = this.get("clients")[i];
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
      set(customMetric, "formula", formula);
      this.save(customMetric);
    },
    updateName: function(customMetric) {
      var data = {name: customMetric.name, function: customMetric.function, formula: customMetric.formula}
      this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?consolidate="+this.get("filter"), data).then((response) => {
        set(customMetric, "name", response.custom_metric.name);
      }, ()=> {
      });
    },
    saveMetric: function(metric) {
      this.save(metric);
    },
  },

  create: function(customMetric) {
    this.get("ajax").post("/i2/custom_metrics?consolidate="+this.get("filter"), customMetric).then((response) => {
      var cm = response.custom_metric;
      cm.top_level = true;
      this.get("customMetrics").pushObject(cm);
    }, ()=> {
    });
  },
  save: function(customMetric) {
    this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?consolidate="+this.get("filter"), customMetric).then((response) => {
      set(customMetric, "formula", response.custom_metric.formula);
      set(customMetric, "formulaString", response.custom_metric.formulaString);
      this.set("reloadUnmapped", this.get("random").hex(10));
    }, ()=> {
    });
  },
});
