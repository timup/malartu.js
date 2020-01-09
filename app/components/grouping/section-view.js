import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed, set } from '@ember/object';

export default Component.extend({
  ajax: service(),

  grouping: service(),

  random: service(),

  spacer: service(),

  toast: service(),

  user: service(),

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

  topCustomMetrics: computed("reloadSort", "customMetrics.length", function() {
    var cms = this.get("customMetrics") || [];
    return cms.filter(function(cm) { return cm.top_level; }).sortBy("order");
  }),

  didInsertElement: function() {
    this.set("editing", []);
    this.get("ajax").request("/i2/custom_metrics?grouping="+this.get("section.name")).then((response) => {
      this.set("customMetrics", response.custom_metrics);
    }, (e)=> {
      this.get('toast').toast({response: e});
    });
  },

  actions: {
    addGrouping: function() {
      var last = this.get("topCustomMetrics").sortBy("order")[this.get("topCustomMetrics").length - 1] || {order: 0};
      var customMetric = {
        name: "",
        function: "sum",
        formula: [],
        grouping: this.get("section.name"),
        order: last.order + 1
      };

      this.get("ajax").post("/i2/custom_metrics", customMetric).then((response) => {
        var cm = response.custom_metric;
        cm.top_level = true;
        this.get("customMetrics").pushObject(cm);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },

    addMetric: function(metric) {
      var editing = this.get("editing")[0];
      if(editing && editing.type == "custom"){
        var customMetric = this.get("customMetrics").filter(function(m) {
          return m.id == editing.id;
        })[0];
        var type = "metric";
        if(metric.custom) { type = "custom"; }
        if(metric.user_defined) { type = "user_defined"; }
        if(customMetric) {
          customMetric.formula.pushObject({
            id: metric.id,
            name: metric.name,
            type: type
          });
          this.save(customMetric);
        }
      }else{
        this.get('toast').toast({message: "Please pick a grouping."});
      }
    },

    copyNaming: function() {
      this.set("namingCopy", !this.namingCopy);
    },

    delete: function(metric) {
      this.get("grouping").delete(metric, "grouping="+this.get("section.name"));
      this.get("customMetrics").removeObject(metric);
    },

    deleteSection: function() {
      if(!confirm('Are you sure? This action can not be undone.')) { return true; } else{
        this.ajax.delete("/i2/custom_metrics/all?grouping="+this.section.name).then(() => {
          this.removeSection(this.section.name);
          this.get('toast').toast({message: "Removed Grouping Section"});
        }, (e)=> {
          this.get('toast').toast({response: e});
        });
      }
    },

    editSection: function(name) {
      this.editSection(name);
    },

    editLabel: function(name) {
      this.set('editingLabel', name);
    },

    moveUp: function(metric) {
      var currentOrder = metric.order;
      if(metric.order > 1){
        var before = this.get("topCustomMetrics")[currentOrder - 2];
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
      var next = this.get("topCustomMetrics")[currentOrder];
      if(next) {
        set(metric, "order", currentOrder + 1);
        this.save(metric);
        set(next, "order", currentOrder);
        this.save(next);
        this.set("reloadSort", this.get("random").hex(10));
      }
    },

    moveTo: function(metric) {
      this.get("grouping").moveTo(
        metric,
        this.get("editing"),
        this.get("customMetrics"),
        "grouping="+this.get("section.name")
      );
      this.set("reloadSort", this.get("random").hex(10));
      this.set("editing", []);
      this.get("spacer").setHeight();
      this.set("showGroupTitles", false);
    },

    saveMetric: function(metric) {
      this.save(metric);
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
      this.get("spacer").setHeight();
    },

    updateName: function(name) {
      this.ajax.put("/i2/custom_metrics/all?grouping="+this.section.name, {name: name}).then((response) => {
        set(this.section, "name", response.name);
      }, (e)=> {
        this.get('toast').toast({response: e});
      });
    },

    copy: function() {
      var name = this.copySectionName;
      if (this.sections.filter(function(s) { return s.name == name; }).length > 0) {
        this.get('toast').toast({message: "Section already exists"});
      }else{
        this.ajax.post("/i2/custom_metrics/copy?grouping="+this.section.name, {name: name}).then((response) => {
          this.addSection(response.name);
          this.get('toast').toast({message: "Copied Grouping Section"});
          this.set("copySectionName", null);
          this.set("namingCopy", false);
        }, (e)=> {
          this.get('toast').toast({response: e});
        });
      }
    },

    noop: function() { },
  },
  
  save: function(customMetric) {
    this.get("ajax").put("/i2/custom_metrics/"+customMetric.id+"?grouping="+this.get("section.name"), customMetric).then((response) => {
      set(customMetric, "formula", response.custom_metric.formula);
      set(customMetric, "formulaString", response.custom_metric.formulaString);
    }, ()=> {
    });
  },

});
