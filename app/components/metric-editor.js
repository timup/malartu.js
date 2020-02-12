import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { later } from "@ember/runloop";
import { computed, set } from "@ember/object";

export default Component.extend({
  ajax: service(),

  user: service(),

  toast: service(),

  /**
   * If the metric is not to be persisted
   *
   * @property text
   * @type {Boolean}
   * @default false
   * @public
   */
  phantom: false,

  steps: [{ name: "Data", url: "/i2/dashboard/elements/data" }],

  didInsertElement: function() {
    var t = this;
    if (this.editingMetric.function && this.editingMetric.function == "if") {
      this.setIf();
    }
    later(function() {
      t.formulaSortable();
      Mousetrap.bind("fn+=", function() { t.send("addOperator", "+"); });
      Mousetrap.bind("fn+-", function() { t.send("addOperator", "-"); });
      Mousetrap.bind("fn+8", function() { t.send("addOperator", "*"); });
      Mousetrap.bind("fn+/", function() { t.send("addOperator", "/"); });
      Mousetrap.bind("fn+9", function() { t.send("addOperator", "("); });
      Mousetrap.bind("fn+0", function() { t.send("addOperator", ")"); });
    }, 500);
  },
  willDestroyElement() {
    Mousetrap.unbind("fn+=");
    Mousetrap.unbind("fn+-");
    Mousetrap.unbind("fn+8");
    Mousetrap.unbind("fn+/");
    Mousetrap.unbind("fn+9");
    Mousetrap.unbind("fn+0");
  },

  metricsAllowed: computed("editingMetric.function", function() {
    var func = this.get("editingMetric.function");
    if (["avg", "bestfit", "cgr", "gain/loss", "-gain/loss", "sgr"].includes(func)) {
      return 1;
    } else if (["dso", "ma"].includes(func)) {
      return 2;
    } else {
      return 100;
    }
  }),

  formulaInputs: computed(
    "editingMetric.{function,formula.length}",
    function() {
      var func = this.get("editingMetric.function");
      if ("dso" == func) {
        return ["Accounts Receivable", "Net Credit Sales"];
      } else if ("ma" == func) {
        return ["Metric", "N"];
      } else {
        return null;
      }
    }
  ),

  setIf: function() {
    var formula = this.editingMetric.formula;
    this.set("ifMetric", formula[0]);
    formula.shift();
    if (formula.length == 0) {
      this.set("ifSteps", [
        { operator: { type: "operator", name: ">" }, compared: {}, return: {} }
      ]);
      return;
    }
    var stepCount = formula.length / 3;
    var steps = [];
    for (var i = 0; i < stepCount; i++) {
      var step = {
        operator: formula[i * 3],
        compared: formula[i * 3 + 1],
        return: formula[i * 3 + 2]
      };
      steps.pushObject(step);
    }
    this.set("ifSteps", steps);
  },

  actions: {
    add: function(type) {
      this.set("adding", type);
    },

    stopAdding: function() {
      this.set("adding", null);
    },

    addMetricInto: function(base, extras) {
      var metric = Object.assign({}, base);
      if (
        metric.user_defined ||
        (metric.kind && metric.kind == "user_defined")
      ) {
        set(metric, "type", "user_defined");
      } else if (metric.custom) {
        set(metric, "type", "custom");
      } else {
        set(metric, "type", "metric");
      }
      if (extras.client && extras.client.length > 1) {
        set(metric, "name", extras.client + " - " + metric.name);
      }

      if (metric.column && metric.column.length > 1) {
        set(metric, "name", metric.name + " - " + metric.column);
      }else if (metric.filter && metric.filter.length > 1 && !metric.user_defined) {
        set(metric, "name", metric.name + " - " + metric.filter);
      }

      if (this.editingMetric.function && this.editingMetric.function == "if") {
        if (this.stepField == "metric") {
          this.set("ifMetric", metric);
        } else if (this.stepField == "compared" || this.stepField == "return") {
          var step = this.ifSteps[this.stepIndex];
          set(step, this.stepField, metric);
        }
      } else {
        this.editingMetric.formula.pushObject(metric);
      }

      this.get("toast").toast({
        message: `${metric.name} added to formula`
      });
    },

    addDate: function() {
      if (this.editingMetric.function && this.editingMetric.function == "if") {
        if (this.stepField == "metric") {
          this.set("ifMetric", { type: "variable", name: "$date" });
          for (var i = 0; i < this.ifSteps.length; i++) {
            var step = this.ifSteps[i];
            set(step, "compared", { type: "variable", name: "$today" });
          }
        }
      }
    },

    addNumber: function() {
      var number = document.getElementById("CMnumber").value;
      if (this.editingMetric.function && this.editingMetric.function == "if") {
        if (this.stepField == "compared" || this.stepField == "return") {
          var step = this.ifSteps[this.stepIndex];
          set(step, this.stepField, { type: "number", name: number });
        }
      } else {
        this.get("editingMetric.formula").pushObject({
          type: "number",
          name: number
        });
      }
      this.send("stopAdding");
      this.get("toast").toast({
        message: `${number} added to formula`
      });
    },

    addOperator: function(operator) {
      this.get("editingMetric.formula").pushObject({
        type: "operator",
        name: operator
      });
      this.send("stopAdding");
      this.get("toast").toast({
        message: `Operator added to formula`
      });
    },

    addFunction: function(func) {
      if (this.get("editingMetric.function") == func) {
        set(this.get("editingMetric"), "function", "eval");
      } else {
        set(this.get("editingMetric"), "function", func);
        if (func == "if") {
          this.setIf();
        }
      }
      this.send("stopAdding");
    },

    addVariable(variable) {
      this.get("editingMetric.formula").pushObject({
        type: "variable",
        name: variable
      });
    },

    editFormulaMetric(index, value) {
      set(this.get(`editingMetric.formula.${index}`), "option", value);
    },

    deleteMe: function(index) {
      var item = this.get("editingMetric.formula")[index];
      this.get("editingMetric.formula").removeObject(item);
    },

    deleteMetric(metric) {
      this.get("editingMetric.formula").removeObject(metric);
    },

    // If Functions
    addStep: function() {
      var compared = {};
      if(this.ifMetric.type == "variable") { compared = {type: "variable", name: "$today"}; }
      this.ifSteps.pushObject({
        operator: { type: "operator", name: ">" },
        compared: compared,
        return: {}
      });
    },

    removeStep: function(index) {
      var steps = this.ifSteps.filter(function(s, i) {
        return i != index;
      });
      this.set("ifSteps", steps);
    },

    selectIfStepItem: function(index, field) {
      this.set("stepIndex", index);
      this.set("stepField", field);
    },

    setStepField: function(index, field, type, value) {
      var step = this.ifSteps[index];
      set(step, field, { name: value, type: type });
    },

    /////////////////////////////

    // Save Function
    save: function() {
      if (this.get("editingMetric.user_defined")) {
        this.saveUDM();
      } else if (this.get("editingMetric.custom")) {
        this.saveCustom();
      }
    },
  },

  formulaSortable: function() {
    var formulas = document.getElementById("formulaEditor");
    var editor = this;
    if (formulas) {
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
    var items = document.getElementsByClassName("formulaMetric");
    var formula = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (
        item.getAttribute("data-type") == "number" ||
        item.getAttribute("data-type") == "operator"
      ) {
        formula.pushObject({
          name: item.getAttribute("data-name"),
          type: item.getAttribute("data-type")
        });
      } else {
        formula.pushObject({
          id: Number(item.getAttribute("data-id")),
          name: item.getAttribute("data-name"),
          option: item.getAttribute("data-option"),
          type: item.getAttribute("data-type")
        });
      }
    }
    formulas.innerHTML = "";
    set(editor.get("editingMetric"), "formula", formula);
    later(function() {
      editor.set("reloading", false);
    }, 100);
    later(function() {
      editor.formulaSortable();
    }, 400);
  },

  saveCustom: function() {
    if (this.editingMetric.function && this.editingMetric.function == "if") {
      if (!this.ifMetric || !this.ifMetric.name) {
        this.get("toast").toast({
          message: "You must select a metric to compare"
        });
        return false;
      }
      var formula = [this.ifMetric];
      if (!this.ifSteps || this.ifSteps.length == 0) {
        this.get("toast").toast({ message: "You must add If tests" });
        return false;
      }
      for (var i = 0; i < this.ifSteps.length; i++) {
        var step = this.ifSteps[i];
        if (
          !step.operator ||
          !step.operator.name ||
          step.operator.name.length == 0
        ) {
          this.get("toast").toast({
            message: "Step " + (i + 1) + " must have an operator"
          });
          return false;
        }
        if (
          !step.compared ||
          !step.compared.name ||
          step.compared.name.length == 0
        ) {
          this.get("toast").toast({
            message: "Step " + (i + 1) + " must have an compared metric/number"
          });
          return false;
        }
        if (!step.return || !step.return.name || step.return.name.length == 0) {
          this.get("toast").toast({
            message: "Step " + (i + 1) + " must have an return value"
          });
          return false;
        }
        formula.pushObject(step.operator);
        formula.pushObject(step.compared);
        formula.pushObject(step.return);
      }
      set(this.editingMetric, "formula", formula);
    }


    if (this.phantom) {
      this.get("ajax")
        .post("/i2/custom_metrics/validate", this.get("editingMetric"))
        .then(
          (response) => {
            this.savedMetric(response.custom_metric);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    }else{
      this.set("editingMetric.name", document.getElementById("CMname").value);
      if (this.get("editingMetric.id")) {
        this.get("ajax")
          .put(
            "/i2/custom_metrics/" + this.get("editingMetric.id"),
            this.get("editingMetric")
          )
          .then(
            () => {
              this.stopEditing();
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      } else {
        this.get("ajax")
          .post("/i2/custom_metrics", this.get("editingMetric"))
          .then(
            () => {
              this.stopEditing();
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    }
  },
  saveUDM: function() {
    var params = {
      name: document.getElementById("name").value,
      description: document.getElementById("description").value,
      aggregate: document.getElementById("aggregate").value
    };
    if (this.get("editingMetric.id")) {
      this.get("ajax")
        .put("/i2/user_defined_metrics/" + this.get("editingMetric.id"), params)
        .then(
          () => {
            this.sendAction("stopEditing");
          },
          () => {}
        );
    } else {
      this.get("ajax")
        .post("/i2/user_defined_metrics", params)
        .then(
          () => {
            this.sendAction("stopEditing");
          },
          () => {}
        );
    }
  }
});
