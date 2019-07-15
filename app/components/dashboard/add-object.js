import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  user: service(),
  tagName: '',
  steps: [{name: "Browse", url: "/i2/dashboard/elements"}],
  didInsertElement: function() {
    var initialStep = this.get("steps")[0];
    this.get("ajax").request(initialStep.url).then((response) => {
      var elements = this.elementsFrom(response);
      this.set("elements", elements);
      initialStep.elements = elements;
      this.set("steps", [initialStep]);
      this.setSpacerHeight();
    }, ()=> {
    });
  },
  elementsFrom: function(response) {
    return response.elements || response.schedules ||
            response.metrics || response.custom_metrics ||
            response.user_defined_metrics
  },
  actions: {
    stepBackTo: function(index) {
      var steps = this.get("steps").splice(0, index+1);
      var step = steps[steps.length - 1];
      this.set("elements", step.elements);
      this.set("step", step);
      this.set("steps", steps);
      this.send("stopEditor");
      this.setSpacerHeight();
    },

    stepTo: function (element, extraParams) {
      if(element.url){
        var url = element.url;
        if(extraParams) { url = url + "?" + extraParams; }
        url = this.withFilter(url);
        this.get("ajax").request(url).then((response) => {
          var elements = this.elementsFrom(response);
          var step = {name: element.name, url: url, elements: elements};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", elements);
        }, ()=> {
        });
      }else if(element.action){
        this.sendAction(element.action);
      }
      this.setSpacerHeight();
    },
    stepToIntegration: function(element) {
      var url = this.withFilter("/i2/"+element.integration+"/reports");
      this.get("ajax").request(url).then((response) => {
        var elements = response.reports.map(function(report) {
          return {
            name: report.name,
            filters: report.filters,
            type: "dropdown",
            url: this.withFilter("/i2/"+element.integration+"/metrics?report="+report.name)
          };
        });
        var step = {name: element.name, url: this.withFilter(element.url), elements: elements};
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
        element.url = this.withFilter("/i2/"+element.source+"/metrics?"+params);
        this.get("ajax").request(element.url).then((response) => {
          var step = {name: element.name, url: element.url, elements: response.metrics};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", response.metrics);
          this.setSpacerHeight();
        }, ()=> {
        });
      }else if(element.column && !override){
        params = "?report="+element.report+"&name="+element.name+"&source="+element.source;
        if(element.filter){ params = params+"&filter="+element.filter; }
        element.url = this.withFilter("/i2/"+element.source+"/columns"+params);
        this.get("ajax").request(element.url+params).then((response) => {
          var step = {name: element.name, url: element.url, elements: response.metrics};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", response.metrics);
          this.setSpacerHeight();
        }, ()=> {
        });
      }else{
        this.sendAction("addMetric", element);
      }
    },
    startEditor: function(element) {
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


  },
  refresh: function() {
    var steps = this.get("steps");
    var step = steps[steps.length - 1];
    this.get("ajax").request(step.url).then((response) => {
      var elements = response.elements || response.schedules ||
                      response.metrics || response.custom_metrics ||
                      response.user_defined_metrics;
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
  withFilter: function(url) {
    var char = "?";
    if(url.includes("?")) { char = "&"; }
    return url+char+this.get("filter");
  },
});
