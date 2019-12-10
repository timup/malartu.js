import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';
import { computed, observer, set } from '@ember/object';
import { task } from "ember-concurrency";

export default Controller.extend({
  ajax: service(),
  dashboards: service(),
  random: service(),
  router: service(),
  spacer: service(),
  toast: service(),
  user: service(),
  viewService: service(),
  windowView: service(),
  mode: "edit",
  steps: [{name: "Data", url: "/i2/dashboard/elements/data?filter=By Datasource,Custom Metric,User Defined Metric"}],
  stepsBy: computed("steps.length", "editingObject.id", function() {
    if (this.editingObject) {
      var steps = this.steps.filter(function(step) {
        return step.name != "Browse";
      });
      if (steps.length > 0) {
        return steps;
      }
      return [{ name: "Data", url: "/i2/dashboard/elements/data" }];
    } else {
      return this.steps;
    }
  }),
  dashboard: computed("model.sid", function() {
    return this.get("urlTask").perform("/i2/dashboards/"+this.model.sid);
  }),
  objects: computed("model.sid", function() {
    return this.get("urlTask").perform("/i2/dashboards/"+this.model.sid+"/objects");
  }),
  objectsObserver: observer("objects.isFinished", function() {
    this.send("getMetrics");
  }),
  urlTask: task(function*(url) {
    let data = yield this.ajax.request(url).then((response) => {
      return response;
    }, ()=> {
      return null;
    });
    return data;
  }).cancelOn("deactivate"),
  actions: {
    addMetric(element, extras) {
      var metric = Object.assign({}, element);
      // Dashboard Metric Fields
      metric.forecast = this.model.sid;
      metric.metric_id = metric.id;
      var row = { name: element.name, metric: metric, id: this.random.hex(), formula: element.formulaString || null };
      if(this.editingObject.id) {
        this.get("ajax")
          .post("/i2/dashboards/"+ this.model.sid + "/objects/" + this.editingObject.id + "/rows", { row: row })
          .then(
            r => {
              this.editingObject.rows.pushObject(r.object.rows[r.object.rows.length - 1]);
              this.send("getMetrics", this.editingObject.id);
              this.toast.toast({
                message: "Added to " + this.editingObject.name
              });
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      }
    },
    addObject() {
      var sid = this.model.sid;
      var params = { object: { rows: [], name: "", display_increment: "month", period: "year_to_date", size: 4 } };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          response => {
            var object = response.object;
            this.objects.value.objects.pushObject(object);
            this.send("editObject", object.id);
            // this.getMetrics(this.editingObject.id); // fetch object
            // this.scrollToObject(this.editingObject.id);
            // this.get("toast").toast({ message: "Added to Dashboard" });
          },
          error => {
            console.warn(error);
          }
        );
    },

    confirmDeletion() {
      this.set("showDeleteConfirmation", !this.showDeleteConfirmation);
    },

    delete() {
      if (this.deleteName == this.dashboard.value.dashboard.name) {
        var sid = this.dashboard.value.dashboard.sid;
        this.get("ajax")
          .delete("/i2/dashboards/" + sid)
          .then(
            () => {
              this.get("toast").toast({
                message: "Deleted " + this.deleteName
              });
              this.dashboards.remove(this.dashboard.value.dashboard);
              this.set("showDeleteConfirmation", false);
              this.router.transitionTo("dashboard");
            },
            error => {
              console.warn(error);
            }
          );
      } else {
        this.get("toast").toast({ message: "Please type the correct name" });
      }
    },

    editObject(id) {
      var object = this.objects.value.objects.filter(function(o) {
        return id == o.id;
      })[0];
      this.set("editingObject", object);
      this.get("windowView").open("rightSideNav");
    },
    editRowFormula(objectId, id) {
      var object = this.objects.value.objects.filter(function(o) {
        return objectId == o.id;
      })[0];
      if(object) {
        var row = object.rows.filter(function(r) {
          return id == r.id;
        })[0];
        var phantomMetric = {
          custom: true,
          function: "eval",
          formula: []
        };
        row.objectId = objectId;
        if (row.formula && row.formula.length > 1) {
          this.get("ajax").post("/i2/custom_metrics/object", {filter: this.user.filter, custom_metric: {formula: row.formula}}).then((response) => {
            phantomMetric = response.custom_metric;
            this.set("editingRowFormula", row);
            this.set("phantomMetric", phantomMetric);
          }, ()=> {
            this.set("editingRowFormula", row);
            this.set("phantomMetric", phantomMetric);
          });
        }else{
          this.set("editingRowFormula", row);
          this.set("phantomMetric", phantomMetric);
        }
      }
    },

    doneEditingObject() {
      this.set("editingObject", null);
      this.get("windowView").close("rightSideNav");
      this.spacer.setHeight();
    },

    getMetrics(filter = "", retry = 0) {
      var params = "";
      if (filter && filter.length > 1) {
        params = "ids=" + filter;
      }
      this.get("ajax")
        .request(
          "/i2/dashboards/" + this.model.sid + "/metrics?" + params
        )
        .then(
          response => {
            if (this.dashboardData) {
              for (var i = 0; i < response.data.length; i++) {
                var data = response.data[i];
                var current = this.dashboardData.filter(function(d) {
                  return d.id == data.id;
                })[0];
                if (current) {
                  this.dashboardData.removeObject(current);
                }
                this.dashboardData.pushObject(data);
              }
            } else {
              this.set("dashboardData", response.data);
            }
          },
          e => {
            if (e.status == 504 && retry < 3) {
              this.send("getMetrics", filter, retry + 1);
            }
          }
        );
    },

    saveFormula(metric) {
      this.get("ajax")
        .put(
          "/i2/dashboards/"+ this.model.sid + "/objects/" +
            this.editingRowFormula.objectId + "/rows/"+ this.editingRowFormula.id,
          { row: { formula: metric.formulaString } }
        ).then(
          () => {
            set(this.editingRowFormula, "formula", metric.formulaString);
            this.toast.toast({message: "Saved " + this.editingRowFormula.name});
            this.set("phantomMetric", {});
            this.set("editingRowFormula", null);
            this.spacer.setHeight();
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    stopFormula() {
      this.set("phantomMetric", {});
      this.set("editingRowFormula", null);
      this.spacer.setHeight();
    },

    scrollToObject(id, delay) {
      this.scrollToObject(id, delay);
    },

    setName(name) {
      var dashboard = this.dashboard.value.dashboard;
      if (dashboard.name != name) {
        this.get("ajax")
          .put("/i2/dashboards/" + dashboard.sid, { name: name })
          .then(
            response => {
              set(dashboard, "name", name);
              this.dashboards.update(
                dashboard,
                response.dashboard
              );
            },
            () => {}
          );
      }
    }
  },

  scrollToObject(id, delay = 200) {
    later(function() {
      var element = document.getElementById(id);
      if (element) {
        element.scrollIntoView();
      }
    }, delay);
  }
});
