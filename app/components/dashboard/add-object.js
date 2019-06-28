import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  tagName: '',
  steps: [{name: "Browse", url: "/i2/dashboard/elements"}],
  didInsertElement: function() {
    var initialStep = this.get("steps")[0];
    this.get("ajax").request(initialStep.url).then((response) => {
      console.log(response);
      this.set("elements", response.elements);
      initialStep.elements = response.elements;
      this.set("steps", [initialStep]);
    }, ()=> {
    });
  },
  actions: {
    stepBackTo: function(index) {
      var steps = this.get("steps").splice(0, index+1);
      var step = steps[steps.length - 1];
      this.set("elements", step.elements);
      this.set("step", step);
      this.set("steps", steps);
      this.send("stopEditor");
    },
    stepTo: function (element) {
      if(element.url){
        this.get("ajax").request(element.url).then((response) => {
          var elements = response.elements || response.schedules ||
                          response.metrics || response.custom_metrics ||
                          response.user_defined_metrics;
          var step = {name: element.name, url: element.url, elements: elements};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", elements);
        }, ()=> {
        });
      }else if(element.action){
        this.sendAction(element.action);
      }
    },
    stepToIntegration: function(element) {
      this.get("ajax").request("/i2/"+element.integration+"/reports").then((response) => {
        var elements = response.reports.map(function(report) {
          return {
            name: report,
            type: "dropdown",
            url: "/i2/"+element.integration+"/metrics?report="+report
          };
        });
        var step = {name: element.name, url: element.url, elements: elements};
        this.set("step", step);
        this.get("steps").pushObject(step);
        this.set("elements", elements);
      }, ()=> {
      });
    },
    stepToMetric: function(element) {
      if(element.kind == "section"){
        element.url = "/i2/"+element.source+"/metrics?report="+element.report+"&metric_id="+element.id;
        this.get("ajax").request(element.url).then((response) => {
          console.log(response);
          var step = {name: element.name, url: element.url, elements: response.metrics};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", response.metrics);
        }, ()=> {
        });
      }else if(element.column){
        console.log('HERE', element);
        var data = {
          report: element.report,
          name: element.name,
          source: element.source
        };
        var params = "?report="+element.report+"&name="+element.name+"&source="+element.source;
        element.url = "/i2/"+element.source+"/columns"+params;
        this.get("ajax").request(element.url).then((response) => {
          console.log(response);
          var step = {name: element.name, url: element.url, elements: response.metrics};
          this.set("step", step);
          this.get("steps").pushObject(step);
          this.set("elements", response.metrics);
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
      console.log(element);
      this.set("editor", true);
      this.set("editingMetric", element || {});
    },
    stopEditor: function() {
      this.set("editor", false);
      // this.set("editingMetric", {});
      this.refresh();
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


  // type: null,
  // actions: {
  //   addMetric: function(metric) {
  //     this.sendAction("addMetric", metric);
  //   },
  //   setType: function(type) {
  //     this.set("type", type);
  //   },
  // },
});
