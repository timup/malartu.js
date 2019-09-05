import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, observer, set } from "@ember/object";
import { later } from "@ember/runloop";
import html2pdf from "html2pdf.js";

export default Component.extend({
  ajax: service(),

  dashboards: service(),

  router: service(),

  spacer: service(),

  toast: service(),

  user: service(),

  viewService: service(),

  windowView: service(),

  coverCanvas: null,

  dashboardCanvases: null,

  loaded: false,

  showPermissions: false,

  showPdfModal: false,

  mode: "view", // view or edit

  dashboard: {},

  didInsertElement: function() {
    this.fetchDashboard();
    this.set("steps", [{ name: "Browse", url: "/i2/dashboard/elements" }]);
  },

  willDestroyElement: function() {
    Mousetrap.unbind("shift+e");
  },

  shortCuts: observer("view", function() {
    var editor = this;
    if (this.viewService.canView("write", this.view)) {
      Mousetrap.bind("shift+e", function() {
        editor.send("toggleMode");
      });
    }
  }),

  dashboardChange: observer("sid", function() {
    this.fetchDashboard();
  }),

  stepsBy: computed("steps.length", "editingObject", function() {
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

  fetchDashboard: function() {
    var component = this;
    var dashboard = this.get("dashboards.dashboards").filter(function(d) {
      return d.sid == component.get("sid");
    })[0];
    if (dashboard) {
      this.get("ajax")
        .request("/i2/dashboards/" + dashboard.sid)
        .then(
          response => {
            this.set("dashboard", response.dashboard);
            // Update the current theme to the Dashboard Owners
            this.get("user").set("theme", response.theme);
            this.set("view", response.view);

            this.get("ajax")
              .request("/i2/dashboards/" + dashboard.sid + "/objects")
              .then(
                response => {
                  set(this.get("dashboard"), "objects", response.objects);
                  this.set("loaded", true);
                  this.getMetrics();
                },
                () => {
                  this.set("loaded", true);
                }
              );
          },
          () => {}
        );
    } else {
      console.warn("No Dashboard found", component.get("sid"));
    }
  },

  getMetrics: function(filter = "") {
    var params = "";
    if (filter && filter.length > 1) {
      params = "ids=" + filter;
    }
    this.get("ajax")
      .request(
        "/i2/dashboards/" + this.get("dashboard.sid") + "/metrics?" + params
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
        () => {}
      );
  },

  actions: {
    addMetric: function(element, extras) {
      var metric = Object.assign({}, element);
      metric.metric_id = metric.id;
      if (metric.filter && metric.filter.length > 1 && !metric.user_defined) {
        set(metric, "name", metric.name + " - " + metric.filter);
      }
      if (metric.column && metric.column.length > 1) {
        set(metric, "name", metric.name + " - " + metric.column);
      }
      if (extras.client && extras.client.length > 1) {
        set(metric, "name", extras.client + " - " + metric.name);
      }
      var row = { name: metric.name, metric: metric };
      var base;
      if (this.get("editingCell.rowID") && this.get("editingCell.columnID")) {
        base =
          "/i2/dashboards/" +
          this.get("dashboard.sid") +
          "/objects/" +
          this.get("editingCell.objectID");
        var rowID = this.get("editingCell.rowID");
        var columnID = this.get("editingCell.columnID");
        this.get("ajax")
          .put(base + "/cells/" + rowID + "/" + columnID, { metric: metric })
          .then(
            response => {
              var object = this.get("dashboard.objects").filter(function(o) {
                return o.id == response.object.id;
              })[0];
              this.getMetrics(this.get("editingCell.objectID")); // fetch object
              if (object) {
                set(object, "cells", response.object.cells);
              }
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      } else if (
        this.get("editingObject.id") &&
        !["sheet", "text"].includes(this.get("editingObject.kind"))
      ) {
        base =
          "/i2/dashboards/" +
          this.get("dashboard.sid") +
          "/objects/" +
          this.get("editingObject.id");
        this.get("ajax")
          .post(base + "/rows", { row: row })
          .then(
            r => {
              this.get("editingObject.rows").pushObject(
                r.object.rows[r.object.rows.length - 1]
              );
              this.getMetrics(this.get("editingObject.id")); // fetch object
              this.get("toast").toast({
                message: "Added to " + this.editingObject.name
              });
            },
            e => {
              this.get("toast").toast({ response: e });
            }
          );
      } else {
        var sid = this.get("dashboard.sid");
        var params = { object: { rows: [row], name: metric.name } };
        this.get("ajax")
          .post("/i2/dashboards/" + sid + "/objects", params)
          .then(
            response => {
              var object = response.object;
              this.get("dashboard.objects").pushObject(object);
              this.set("editingObject", object);
              this.get("windowView").open("rightSideNav");
              this.getMetrics(this.editingObject.id); // fetch object
              this.scrollToObject(this.editingObject.id);
              this.get("toast").toast({ message: "Added to Dashboard" });
            },
            error => {
              console.warn(error);
            }
          );
      }
      this.set("editingCell", null);
    },

    asTemplate: function() {
      this.get("ajax")
        .request("/i2/dashboards/" + this.dashboard.sid + "/objects/template")
        .then(
          r => {
            console.log(r);
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    addSheet: function() {
      var sid = this.get("dashboard.sid");
      var params = {
        object: { columns: [], rows: [], name: "", kind: "sheet" }
      };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          response => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
            this.set("editingObject", object);
            this.get("windowView").open("rightSideNav");
          },
          error => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    addTable: function() {
      var sid = this.get("dashboard.sid");
      var params = { object: { rows: [], name: "", kind: "table" } };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          response => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
            this.set("editingObject", object);
            this.get("windowView").open("rightSideNav");
          },
          error => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    addText: function() {
      var sid = this.get("dashboard.sid");
      var params = { object: { kind: "text" } };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          response => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
          },
          error => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    closeModal() {
      this.set("showPdfModal", false);
    },

    delete: function() {
      if (!confirm("Are you sure? This action can not be undone")) {
        return true;
      } else {
        var sid = this.get("dashboard.sid");
        this.get("ajax")
          .delete("/i2/dashboards/" + sid)
          .then(
            () => {
              this.get("dashboards").remove(this.get("dashboard"));
              this.get("router").transitionTo("dashboard");
            },
            error => {
              console.warn(error);
            }
          );
      }
    },

    doneEditingObject: function() {
      this.set("editingObject", null);
      this.get("windowView").close("rightSideNav");
    },

    editCell: function(cellRef) {
      this.set("editingCell", cellRef);
      this.get("windowView").close("rightSideNav");
    },

    editObject: function(id) {
      var object = this.get("dashboard.objects").filter(function(o) {
        return id == o.id;
      })[0];
      this.set("editingObject", object);
      this.get("windowView").open("rightSideNav");
    },

    getMetrics: function(filter) {
      this.getMetrics(filter);
    },

    savePdf() {
      this.createDashboardPdf();
    },

    setName: function(name) {
      if (this.get("dashboard.name") != name) {
        this.get("ajax")
          .put("/i2/dashboards/" + this.get("dashboard.sid"), { name: name })
          .then(
            response => {
              set(this.get("dashboard"), "name", name);
              this.get("dashboards").update(
                this.get("dashboard"),
                response.dashboard
              );
            },
            () => {}
          );
      }
    },

    snapshot: function() {
      var data = {
        data: this.get("dashboardData"),
        objects: this.get("dashboard.objects")
      };
      this.get("ajax")
        .post("/i2/dashboards/" + this.get("dashboard.sid") + "/snapshot", data)
        .then(
          response => {
            this.get("router").transitionTo(
              "/dashboards/" +
                this.get("dashboard.sid") +
                "/s/" +
                response.snapshot.sid
            );
          },
          () => {}
        );
    },

    toggleMode: function() {
      var mode = "view";
      if (this.get("mode") == "view") {
        mode = "edit";
      } else {
        this.send("doneEditingObject");
      }
      this.set("mode", mode);
      this.get("spacer").setHeight();
    },

    togglePermissions: function() {
      this.set("showPermissions", !this.get("showPermissions"));
    },

    toggleSnapshots: function() {
      this.set("showSnapshots", !this.get("showSnapshots"));
    },

    scrollToObject: function(id, delay) {
      this.scrollToObject(id, delay);
    }
  },

  createDashboardPdf() {
    let self = this;
    this.set("showPdfModal", true);
    let dashboard = document.getElementById("dashboardView");
    let options = {
      margin: 0.25,
      filename: `${this.dashboard.name}.pdf`,
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      image: { type: "jpeg" },
      html2canvas: { width: 2200 },
      jsPDF: { unit: "in", format: "letter", orientation: "landscape" }
    };
    this.set("pdfProgress", 0)
    // New Promise-based usage:
    let pdfPromise = html2pdf()
      .set(options)
      .from(dashboard)
      .save()

    let progressInterval = setInterval(function() {
      let progress = (pdfPromise.progress.val / pdfPromise.progress.n) * 100;
      self.set("pdfProgress", progress)
    }, 100);

    pdfPromise.then(() => {
      let progress = (pdfPromise.progress.val / pdfPromise.progress.n) * 100;
      self.set("pdfProgress", progress)
    }).finally(() => {
      let progress = (pdfPromise.progress.val / pdfPromise.progress.n) * 100;
      self.set("pdfProgress", progress)
      clearInterval(progressInterval);

      setTimeout(function() {
        self.set('showPdfModal', false)
      }, 1000);
      
    })

    // let self = this;
    // this.set('showPdfModal', true)

    // this.setupCoverCanvas().then(canvas => {
    //   self.set("coverCanvas", canvas);
    //   let pdf = new jsPDF("landscape", "in", "letter");
    //   pdf.addImage(
    //     self.coverCanvas.toDataURL("image/png"),
    //     "PNG", 0, 0, 11, 8.5
    //   );

    //   let dashboardView = document.getElementById('dashboardView');
    //   let objectGrid = document.getElementById('objectGrid-print');
    //   let objects = Array.from(objectGrid.children);

    //   let totalHeight = dashboardView.clientHeight;
    //   let pages = Math.ceil(totalHeight / 1700);

    //   let promises = [];
    //   for (var i = 1; i <= pages; i++) {
    //     promises.push(this.setupDashboardCanvas((1700 * i) - 1700))
    //   }

    //   console.log(promises);

    //   Promise.all(promises).then(function(canvases){
    //     console.log(canvases)
    //     canvases.forEach(function(canvas, index) {
    //       pdf.addPage("letter", "landscape");
    //       pdf.setPage(index + 2);
    //       pdf.addImage(
    //         canvas.toDataURL("image/png"),
    //         "PNG", 0, 0, 11, 8.5
    //       );
    //     })
    //     pdf.save("test.pdf", {returnPromise: true}).then(() => {
    //       self.send('closeModal');
    //     });
    //   });

    //
    // pdf.addPage("letter", "landscape");
    // pdf.setPage(2);
    // pdf.addImage(
    //   this.dashboardCanvas.toDataURL("image/png"),
    //   "PNG", 0, 0, 11, 8.5
    // );
    // });
  },

  setupCoverCanvas() {
    return html2canvas(document.getElementById("coverView"), {
      // windowWidth: 1100,
      // windowHeight: 850,
      // width: 1100,
      // height: 850
    });
  },

  setupDashboardCanvas(canvasY) {
    return html2canvas(document.getElementById("dashboardView"), {
      // windowWidth: 2200,
      // windowHeight: 1700,
      width: 2200,
      height: 1700,
      y: canvasY
    });
  },

  scrollToObject: function(id, delay = 200) {
    later(function() {
      var element = document.getElementById(id);
      if (element) {
        element.scrollIntoView();
      }
    }, delay);
  },

  sortObjectsObserver: observer("dashboard.objects", "mode", function() {
    this.sortObjects();
  }),

  sortObjects: function() {
    var sid = this.get("dashboard.sid");
    var objectRows = document.getElementById("objectGrid");
    var editor = this;
    if (objectRows) {
      Sortable.create(objectRows, {
        animation: 150,
        sort: true,
        handle: ".poisitioning",
        onUpdate: function() {
          var rows = document.getElementsByClassName("malartuObject");
          var batch = [];
          for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            batch.pushObject({ id: row.getAttribute("data-id"), order: i + 1 });
          }
          var data = { objects: batch };
          editor
            .get("ajax")
            .put("/i2/dashboards/" + sid + "/objects", data)
            .then(
              response => {
                // set(editor.get("object"), "rows", response.object.rows);
              },
              () => {}
            );
        }
      });
    }
  }
});
