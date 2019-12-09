import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed, observer, set } from '@ember/object';

function elementLookup(selector) {
  return computed(function() {
    return this.element.querySelector(selector);
  });
}

export default Component.extend({

  classNames: ["Malartu-Consolidate"],

  classNameBindings: ["collapsed:Malartu-Consolidate--collapsed"],

  ajax: service(),

  grouping: service(),

  random: service(),

  spacer: service(),

  user: service(),

  collapsed: false,

  editing: [],

  steps: [],

  filter: "",

  showGroupTitles: false,

  /**
   * @property dataTable
   * @type {HTMLElement}
   * @private
   */
  dataTable: elementLookup('.Malartu-Consolidate').readOnly(),
  
  /**
   * @property table
   * @type {HTMLElement}
   * @private
   */
  table: elementLookup('.Malartu-Consolidate__Table').readOnly(),

  sortedCustomMetrics: computed("reloadSort", "customMetrics.length", function() {
    var cms = this.get("customMetrics") || [];
    return cms.filter(function(cm) { return cm.top_level; }).sortBy("order");
  }),

  didInsertElement() { this.fetchCustomMetrics(); },
  userFilterObs: observer("user.filter", function() { this.fetchCustomMetrics(); }),
  fetchCustomMetrics() {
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
      // Move To
      this.get("grouping").moveTo(
        metric,
        this.get("editing"),
        this.get("customMetrics"),
        "consolidate="+this.get("filter")
      );
      this.set("reloadSort", this.get("random").hex(10));
      this.set("editing", []);
    },
    moveDown: function(metric) {
      this.get("grouping").moveDown(metric, this.get("sortedCustomMetrics"), "consolidate="+this.get("filter"));
      this.set("reloadSort", this.get("random").hex(10));
    },
    moveUp: function(metric) {
      this.get("grouping").moveUp(metric, this.get("sortedCustomMetrics"), "consolidate="+this.get("filter"));
      this.set("reloadSort", this.get("random").hex(10));
    },
    removeCustomMetric: function(customMetric) {
      this.get("grouping").delete(customMetric);
      this.get("customMetrics").removeObject(customMetric);
    },
    setEditingCM: function(customMetric) {
      this.set("editingCustomMetric", customMetric);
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
    this.get("grouping").save(customMetric, "consolidate="+this.get("filter"));
    this.set("reloadUnmapped", this.get("random").hex(10));
    // this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?, customMetric).then((response) => {
    //   set(customMetric, "formula", response.custom_metric.formula);
    //   set(customMetric, "formulaString", response.custom_metric.formulaString);
    //   this.set("reloadUnmapped", this.get("random").hex(10));
    // }, ()=> {
    // });
  },
});
