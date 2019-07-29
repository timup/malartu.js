import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { computed, set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  steps: [{name: "Data", url: "/i2/dashboard/elements/data"}],
  didInsertElement: function() {
    var t = this;
    later((function() { t.formulaSortable(); }), 500);
  },
  metricsAllowed: computed("editingMetric.function", function() {
    var func = this.get("editingMetric.function");
    if(["avg", "cgr", "gain/loss", "-gain/loss", "sgr"].includes(func)){
      return 1;
    }else if(["dso", "ma"].includes(func)){
      return 2;
    }else{
      return 100;
    }
  }),
  formulaInputs: computed("editingMetric.function", "editingMetric.formula.length", function() {
    var func = this.get("editingMetric.function");
    console.log(this.get("editingMetric.formula"));
    if("dso" == func){
      console.log(["Accounts Receivable", "Net Credit Sales"]);
      return ["Accounts Receivable", "Net Credit Sales", "N"];
    }else if("ma" == func){
      return ["Metric", "N"];
    }else{
      return null;
    }
  }),
  actions: {
    add: function(type) { this.set("adding", type); },
    stopAdding: function() { this.set("adding", null); },
    addMetricInto: function(metric) {
      if(metric.user_defined){
        metric.type = "user_defined";
        this.get("editingMetric.formula").pushObject(metric);
      }else if(metric.custom){
        metric.type = "custom";
        this.get("editingMetric.formula").pushObject(metric);
      }else{
        metric.type = "metric";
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
    addFunction: function(func) {
      if(this.get("editingMetric.function") == func){
        set(this.get("editingMetric"), "function", "eval");
      }else{
        set(this.get("editingMetric"), "function", func);
      }
      this.send("stopAdding");
    },
    deleteMe: function(index) {
      var item = this.get("editingMetric.formula")[index];
      this.get("editingMetric.formula").removeObject(item);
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

  formulaSortable: function() {
    var formulas = document.getElementById("formulaEditor");
    var editor = this;
    if(formulas){
      Sortable.create(formulas, {
        animation: 150,
        sort: true,
        onUpdate: function() {
          editor.reloadFromFormula();
        }
      });
    }
  },
  reloadFromFormula: function() {
    var formulas = document.getElementById("formulaEditor");
    var editor = this;
    editor.set("reloading", true);
    var items = document.getElementsByClassName("metric");
    var formula = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (item.getAttribute("data-type") == "number" || item.getAttribute("data-type") == "operator") {
        formula.pushObject({name: item.getAttribute("data-name"), type: item.getAttribute("data-type")});
      }else{
        formula.pushObject({id: Number(item.getAttribute("data-id")), name: item.getAttribute("data-name"), type: item.getAttribute("data-type")});
      }
    }
    formulas.innerHTML = "";
    set(editor.get("editingMetric"), "formula", formula);
    later((function() { editor.set("reloading", false);  }), 100);
    later((function() { editor.formulaSortable(); }), 400);
  },

  saveCustom: function() {
    this.set("editingMetric.name", document.getElementById("CMname").value);
    if(this.get("editingMetric.id")){
      this.get("ajax").put("/i2/custom_metrics/"+this.get("editingMetric.id"), this.get("editingMetric")).then(() => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }else{
      this.get("ajax").post("/i2/custom_metrics", this.get("editingMetric")).then(() => {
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
      this.get("ajax").put("/i2/user_defined_metrics/"+this.get("editingMetric.id"), params).then(() => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }else{
      this.get("ajax").post("/i2/user_defined_metrics", params).then(() => {
        this.sendAction("stopEditing");
      }, ()=> {
      });
    }
  },
});
