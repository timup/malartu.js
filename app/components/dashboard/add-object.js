import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  toast: service(),
  user: service(),
  tagName: '',
  steps: [{name: "Browse", url: "/i2/dashboard/elements"}],

  standalone: false,

  onClose: null,

  didInsertElement: function() {
    var latestStep = this.steps[this.steps.length - 1];
    this.set("elements", latestStep.elements);
    this.set("step", latestStep);
    this.setSpacerHeight();
    if(!this.elements || this.elements.length == 0){
      this.get("ajax").request(latestStep.url).then((response) => {
        var elements = this.elementsFrom(response);
        this.set("elements", elements);
        latestStep.elements = elements;
        this.set("elements", latestStep.elements);
        this.set("step", latestStep);
        this.setSpacerHeight();
      }, ()=> {
      });
    }
  },
  elementsFrom: function(response) {
    return response.elements || response.schedules ||
            response.metrics || response.custom_metrics ||
            response.user_defined_metrics || response.sections ||
            response.clients;
  },
  removeSearch: function() {
    this.set("search", null);
    // refocus on search
    var s = document.getElementById('addObjectSearch');
    if (s) { s.focus(); }
  },
  actions: {
    stepBackTo: function(index) {
      this.removeSearch();
      var steps = this.get("steps").splice(0, index+1);
      var step = steps[steps.length - 1];
      this.set("elements", step.elements);
      this.set("step", step);
      this.set("steps", steps);
      this.set("editor", false);
      this.setSpacerHeight();
      this.setStepFilter();
    },

    stepTo: function (element) {
      this.removeSearch();
      if(element.url){
        var url = element.url;
        url = this.withParams(url);
        this.get("ajax").request(url).then((response) => {
          var elements = this.elementsFrom(response);
          var step = element;
          step.url= url;
          step.elements= elements;
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", elements);
          this.setSpacerHeight();
        }, ()=> {
        });
      }else if(element.action){
        this.sendAction(element.action);
      }
    },
    // Step into element with filter
    stepToClient: function(element) {
      this.removeSearch();
      var step = {};
      step = Object.assign(step, this.steps[this.steps.length - 2]);
      step.filter = "client_id=" +element.id;
      var char = "?";
      if(step.url.includes("?")) { char = "&"; }
      step.url = step.url + char +"client_id=" +element.id;
      step.name = element.name;
      step.client = element.name;
      this.send("stepTo", step);
    },
    stepToIntegration: function(element) {
      this.removeSearch();
      var addObject = this;
      var url = this.withParams("/i2/"+element.integration+"/reports");
      this.get("ajax").request(url).then((response) => {
        var elements = response.reports.map(function(report) {
          return {
            name: report.name,
            filters: report.filters,
            source: report.source,
            type: "dropdown",
            url: addObject.withParams("/i2/"+element.integration+"/metrics?report="+report.name),
            columns_only: report.columns_only // Reports with only Columns
          };
        });
        var step = {name: element.name, url: addObject.withParams(element.url), elements: elements};
        this.set("step", step);
        this.get("steps").pushObject(step);
        this.set("elements", elements);
        this.setSpacerHeight();
      }, ()=> {
      });
    },
    stepToMetric: function(element, override = false) {
      this.send("showFilters", null);
      var params = "report="+element.report+"&metric_id="+element.id;
      if(element.kind == "section" && !override){
        if(element.filter) { params = params +"&filter="+element.filter; }
        element.url = this.withParams("/i2/"+element.source+"/metrics?"+params);
        this.get("ajax").request(element.url).then((response) => {
          var step = {name: element.name, url: element.url, elements: response.metrics};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", response.metrics);
          this.removeSearch();
          this.setSpacerHeight();
        }, (e)=> {
          this.get('toast').toast({response: e});
        });
      }else{
        this.addMetric(element, this.stepKeys());
      }
    },
    stepIntoMetric: function(element, override = false) {
      this.removeSearch();
      if(element.custom){
        this.get("ajax").request("/i2/custom_metrics/"+element.id).then((response) => {
          var elements = response.custom_metric.formula.reject(function(t) {
            return t.type == "number" || t.type == "operator";
          }).map(function(f) {
            var e = {
              id: f.id,
              name: f.name,
              custom: f.type == "custom",
              user_defined: f.type == "user_defined",
            };
            if(e.custom || e.grouping){
              e.url = "/i2/custom_metrics/"+f.id;
            }else{
              e.kind = f.type;
            }
            return e;
          });
          var step = {url: "/i2/custom_metrics/"+element.id, name: element.name, elements: elements};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", elements);
          this.setSpacerHeight();
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }
    },
    filterReportBy: function(element, filter) {
      var url = this.withParams("/i2/"+element.source+"/columns?report="+element.name);
      if(filter) { url = url+"&filter="+filter; }
      this.get("ajax").request(url).then((response) => {
        var elements = response.columns.map(function(column) {
          var u = element.url;
          if(filter) { u = u+"&filter="+filter; }
          if(column){ u = u+"&column="+column; }
          return {
            name: column || filter,
            column: column,
            url: u,
            filter: true
          };
        });
        if(elements.length == 1){
          this.send("stepTo", elements[0]);
        }else{
          var step = element;
          step.elements = elements;
          // step.url = url;
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", elements);
          this.setSpacerHeight();
        }
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    startEditor: function(element) {
      this.removeSearch();
      if(element == "custom"){
        element = {
          custom: true,
          function: "eval",
          formula: []
        };
      }else if (element == "user_defined"){
        element = {user_defined: true};
      }
      this.set("editor", true);
      this.set("editingMetric", element || {});
      this.setSpacerHeight();
    },
    stopEditor: function() {
      this.set("editor", false);
      // this.set("editingMetric", {});
      this.refresh();
      this.setSpacerHeight();
    },
    // Filters
    showFilters: function(id) {
      if(this.get("viewingFiltersFor") == id) {
        this.set("viewingFiltersFor", null);
      }else{
        this.set("viewingFiltersFor", id);
      }
    },

    // Metric Actions
    copyMetric: function(element) {
      var copy = {};
      copy = Object.assign(copy, element);
      copy.id = null;
      this.get("ajax").post("/i2/custom_metrics", copy).then((response) => {
        this.get("elements").pushObject(response.custom_metric);
        this.send("startEditor", response.custom_metric);
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    deleteMetric: function(element) {
      if(!confirm('Are you sure? This action can not be undone')) { return true; } else{
        var path = "/i2/";
        if(element.custom) {
          path = "/i2/custom_metrics/"+element.id;
        }else if(element.user_defined){
          path = "/i2/user_defined_metrics/"+element.id;
        }

        this.get("ajax").delete(path).then(() => {
          this.get("elements").removeObject(element);
        }, (e)=> {
          this.get("toast").toast({response: e});
        });
      }
    },
  },
  refresh: function() {
    var steps = this.get("steps");
    var step = steps[steps.length - 1];
    this.get("ajax").request(step.url).then((response) => {
      var elements = this.elementsFrom(response);
      set(step, "elements", elements);
      this.set("elements", elements);
    }, ()=> {
    });
  },
  setSpacerHeight: function() {
    later((function() {
      var spacer = document.getElementById("addObjectSpacer");
      var addObjects = document.getElementById("dashboardAddObjects");
      if(spacer && addObjects){
        if(addObjects.offsetHeight){
          spacer.style.height = addObjects.offsetHeight + 'px';
        }
      }
    }), 100);
  },
  setStepFilter: function() {
    var stepFilter = this.steps.mapBy("filter").filter(function(filter) {
      return filter != undefined;
    })[0];
    this.set("stepFilter", stepFilter);
  },
  withParams: function(url) {
    url = this.withFilter(url);
    return this.withColumn(url);
  },
  withColumn: function(url) {
    if(!url) { return url; }
    var column = this.steps.mapBy("column").filter(function(column) {
      return column != undefined;
    })[0];
    if(url && url.includes("column=")) { return url; }
    if(column) { return url + "&column=" + column; }
    return url;
  },
  withFilter: function(url) {
    this.setStepFilter();
    if(url) {
      var char = "?";
      if(url.includes("?")) { char = "&"; }
      // Take any step filter before global filter
      var filter = this.stepFilter || this.get("filter");
      return url+char+filter;
    } else {
      return "";
    }
  },
  // Passes any data on the existing steps
  //   when a Client is being filtered add in
  stepKeys: function() {
    var keys = {};
    var client = this.steps.mapBy("client").filter(function(client) {
      return client != undefined && client != null;
    })[0];
    if(client){ keys.client = client; }
    return keys;
  },
});
