import { htmlSafe } from '@ember/template';
import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed, observer, set } from "@ember/object";
import { later } from "@ember/runloop";

import html2pdf from "html2pdf.js";
import moment from "moment";

const coverPageArt = "/assets/images/trianglify.png";
const pdfDownload = "/assets/images/download.svg";
const pdfPageHeight = 1632;
const pdfPageWidth = 2112;

export default Component.extend({
  ajax: service(),

  dashboards: service(),

  pdf: service("pdf-service"),

  router: service(),

  spacer: service(),

  toast: service(),

  url: service(),

  user: service(),

  viewService: service(),

  windowView: service(),

  coverCanvas: null,

  dashboardCanvases: null,

  dashboardName: null,

  dateNow: moment().format("DD MMMM, YYYY"),

  loaded: false,

  pdfDownload,

  pdfPageHeight,

  pdfPageWidth,

  pdfProgress: 0,

  showAddObjectsSheet: false,

  showDetailsModal: false,

  showErrors: false,

  showPermissions: false,

  showPdfModal: false,

  showTemplateInstructionsSheet: false,

  pickObjectsPeriod: false,

  mode: "view", // view or edit

  dashboard: {},

  didInsertElement: function () {
    this.fetchDashboard();
    this.set("steps", [{ name: "Browse", url: "/i2/dashboard/elements" }]);
    this.set("dashboardName", this.get("dashboard.name"));

    if (this.get("showTemplateInstructions", true)) {
      this.get("windowView").open("rightSideSheet");
      this.set("showTemplateInstructionsSheet", true);
      this.set("showTemplateInstructions", null);
    }
  },

  willDestroyElement: function () {
    Mousetrap.unbind("shift+e");
    Mousetrap.unbind("shift+b");
    Mousetrap.unbind("t a b l e");
    Mousetrap.unbind("s h e e t");
    Mousetrap.unbind("t e x t");
  },

  cacheTime: computed("dashboard.cached", function () {
    return moment(this.dashboard.cachedAt).format("lll");
  }),

  shortCuts: computed("view", function () {
    var editor = this;
    if (this.viewService.canView("write", this.view)) {
      Mousetrap.bind("shift+e", function () {
        editor.send("toggleMode");
      });

      Mousetrap.bind("shift+b", function () {
        if (editor.mode == "edit") {
          editor.set("showAddObjectsSheet", !editor.showAddObjectsSheet);
        }
      });

      Mousetrap.bind("t a b l e", function () {
        if (editor.mode == "edit" && editor.showAddObjectsSheet) {
          editor.send("addTable");
        }
      });

      Mousetrap.bind("s h e e t", function () {
        if (editor.mode == "edit" && editor.showAddObjectsSheet) {
          editor.send("addSheet");
        }
      });

      Mousetrap.bind("t e x t", function () {
        if (editor.mode == "edit" && editor.showAddObjectsSheet) {
          editor.send("addText");
        }
      });
    }
    return "";
  }),

  dashboardChange: observer("sid", function () {
    this.fetchDashboard();
  }),

  brandImage: computed("user.account", function () {
    let image;
    if (this.user.account) {
      image = this.user.account.logo;
    }
    return image;
  }),

  coverPageArt,

  coverPageArtStyle: computed("coverPageArt", "theme", function () {
    return htmlSafe(`
      background-image: url("${this.coverPageArt}");
    `);
  }),

  reportFooterDisclaimer: computed("user", function () {
    let accountName = this.get("user.account.name");
    let dateNow = this.get("dateNow");

    return `Prepared for ${accountName} - ${dateNow}`;
  }),

  hasAdminPermissions: computed("view", function () {
    let permission = this.get("viewService").canView("admin", this.get("view"));
    return permission;
  }),

  hasWritePermissions: computed("view", function () {
    let permission = this.get("viewService").canView("write", this.get("view"));
    return permission;
  }),

  theme: computed("user.theme", function () {
    if (this.user && this.user.theme) {
      return {
        primary: this.user.theme.primary || "5d9d3c",
        secondary: this.user.theme.secondary || "88bf4a",
        tertiary: this.user.theme.tertiary || null,
      };
    } else {
      return {
        primary: "5d9d3c",
        secondary: "88bf4a",
        tertiary: null,
      };
    }
  }),

  stepsBy: computed("steps.length", "editingObject.id", function () {
    if (this.editingObject) {
      var steps = this.steps.filter(function (step) {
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

  fetchDashboard: function () {
    let { dashboard } = this.getProperties("dashboard");

    if (dashboard) {
      this.get("user").set("theme", dashboard.theme);
    }

    this.get("ajax")
      .request("/i2/dashboards/" + dashboard.sid + "/objects")
      .then(
        (response) => {
          set(this.get("dashboard"), "objects", response.objects);
          set(this.get("dashboard"), "cached", response.cached);
          set(this.get("dashboard"), "cachedAt", response.cached_at);
          this.set("loaded", true);
          this.getAllMetrics();
        },
        () => {
          this.set("loaded", true);
        }
      );
  },

  getAllMetrics: function () {
    var comp = this;
    this.dashboard.objects.map(function (object) {
      comp.getMetrics(object.id);
    });
  },

  getMetrics: function (filter = "", retry = 0) {
    var params = "";
    if (filter && filter.length > 1) {
      params = "ids=" + filter;
    }
    this.get("ajax")
      .request(
        "/i2/dashboards/" + this.get("dashboard.sid") + "/metrics?" + params
      )
      .then(
        (response) => {
          if (this.dashboardData) {
            for (var i = 0; i < response.data.length; i++) {
              var data = response.data[i];
              var current = this.dashboardData.filter(function (d) {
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
        (e) => {
          if (e.status == 504 && retry < 5) {
            this.getMetrics(filter, retry + 1);
          }
        }
      );
  },

  actions: {
    addMetric: function (element, extras) {
      var metric = Object.assign({}, element);
      metric.metric_id = metric.id;

      if (metric.column && metric.column.length > 1) {
        set(metric, "name", metric.name + " - " + metric.column);
      } else if (
        metric.filter &&
        metric.filter.length > 1 &&
        !metric.user_defined
      ) {
        set(metric, "name", metric.name + " - " + metric.filter);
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
            (response) => {
              var object = this.get("dashboard.objects").filter(function (o) {
                return o.id == response.object.id;
              })[0];
              this.getMetrics(this.get("editingCell.objectID")); // fetch object
              if (object) {
                set(object, "cells", response.object.cells);
              }
            },
            (e) => {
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
            (r) => {
              this.get("editingObject.rows").pushObject(
                r.object.rows[r.object.rows.length - 1]
              );
              this.getMetrics(this.get("editingObject.id")); // fetch object
              this.get("toast").toast({
                message: "Added to " + this.editingObject.name,
              });
            },
            (e) => {
              this.get("toast").toast({ response: e });
            }
          );
      } else {
        var sid = this.get("dashboard.sid");
        var params = { object: { rows: [row], name: metric.name } };
        this.get("ajax")
          .post("/i2/dashboards/" + sid + "/objects", params)
          .then(
            (response) => {
              var object = response.object;
              this.get("dashboard.objects").pushObject(object);
              this.set("editingObject", object);
              this.get("windowView").open("rightSideNav");
              this.getMetrics(this.editingObject.id); // fetch object
              this.scrollToObject(this.editingObject.id);
              this.get("toast").toast({ message: "Added to Dashboard" });
            },
            (error) => {
              console.warn(error);
            }
          );
      }
      this.set("editingCell", null);
    },

    asTemplate: function () {
      this.get("ajax")
        .request("/i2/dashboards/" + this.dashboard.sid + "/objects/template")
        .then(
          (r) => {},
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    addSheet: function () {
      var sid = this.get("dashboard.sid");
      var params = {
        object: {
          columns: [],
          rows: [],
          name: "",
          kind: "sheet",
          display_increment: "year",
        },
      };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          (response) => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
            this.set("editingObject", object);
            this.scrollToObject(object.id);
            this.get("toast").toast({ message: "Sheet added to dashboard" });
          },
          (error) => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    addTable: function () {
      var sid = this.get("dashboard.sid");
      var params = { object: { rows: [], name: "", kind: "table" } };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          (response) => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
            this.set("editingObject", object);
            this.scrollToObject(object.id);
            this.get("toast").toast({ message: "Table added to dashboard" });
          },
          (error) => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    addText: function () {
      var sid = this.get("dashboard.sid");
      var params = { object: { kind: "text" } };
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/objects", params)
        .then(
          (response) => {
            var object = response.object;
            this.get("dashboard.objects").pushObject(object);
            this.scrollToObject(object.id);
            this.get("toast").toast({
              message: "Text block added to dashboard",
            });
          },
          (error) => {
            console.warn(error);
          }
        );
      this.set("editingCell", null);
    },

    closeModal(field) {
      this.set(field, false);
    },

    handleCloseTemplateInstructions() {
      this.closeTemplateInstructions();
    },

    confirmDeletion: function () {
      this.set("showDeleteConfirmation", true);
    },

    copyDashboard: function () {
      var sid = this.get("dashboard.sid");
      this.get("ajax")
        .post("/i2/dashboards/" + sid + "/copy")
        .then(
          (response) => {
            this.get("dashboards").add(response.dashboard);
            this.get("router").transitionTo(
              "dashboard/show",
              response.dashboard.sid
            );
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },

    delete: function () {
      if (this.deleteName == this.dashboard.name) {
        var sid = this.get("dashboard.sid");
        this.get("ajax")
          .delete("/i2/dashboards/" + sid)
          .then(
            () => {
              this.get("toast").toast({
                message: "Deleted " + this.deleteName,
              });
              this.get("dashboards").remove(this.get("dashboard"));
              this.get("router").transitionTo("dashboard");
            },
            (error) => {
              console.warn(error);
            }
          );
      } else {
        this.get("toast").toast({ message: "Please type the correct name" });
      }
    },

    doneEditingObject: function () {
      this.set("editingObject", null);
      this.get("windowView").close("rightSideNav");
    },

    editCell: function (cellRef) {
      this.set("editingCell", cellRef);
      this.get("windowView").close("rightSideNav");
    },

    editObject: function (id) {
      var object = this.get("dashboard.objects").filter(function (o) {
        return id == o.id;
      })[0];
      this.get("windowView").open("rightSideNav");
      this.set("editingObject", object);
      this.set("showAddObjectsSheet", false);
      this.closeTemplateInstructions();
    },

    getMetrics: function (filter) {
      this.getMetrics(filter);
    },

    hideErrors: function () {
      this.set("showErrors", false);
    },

    openTemplateInstructionsSheet() {
      this.set("showTemplateInstructionsSheet", true);
      this.get("windowView").open("rightSideSheet");
    },

    savePdf() {
      var comp = this;
      this.set("showPdfModal", true);

      later(function () {
        comp.createDashboardPdf();
        // Default animation is 1000
        // https://www.chartjs.org/docs/latest/configuration/animations.html#animation-configuration
      }, 1200);
    },

    setName() {
      const name = this.get("dashboardName");
      if (this.get("dashboard.name") != name) {
        this.get("ajax")
          .put("/i2/dashboards/" + this.get("dashboard.sid"), { name: name })
          .then(
            (response) => {
              set(this.get("dashboard"), "name", name);
              this.get("dashboards").update(
                this.get("dashboard"),
                response.dashboard
              );
              this.set("showDetailsModal", false);
            },
            () => {}
          );
      }
      this.set("showDetailsModal", false);
    },

    showAddObjectsSheet() {
      this.set("showAddObjectsSheet", true);
    },

    snapshot: function () {
      let goals = this.get("goals").map((goal) => {
        return goal.toJSON();
      });

      let data = {
        data: this.get("dashboardData"),
        goals: goals,
        objects: this.get("dashboard.objects"),
      };

      this.get("ajax")
        .post("/i2/dashboards/" + this.get("dashboard.sid") + "/snapshot", data)
        .then(
          (response) => {
            this.get("router").transitionTo(
              "/dashboards/" +
                this.get("dashboard.sid") +
                "/s/" +
                response.snapshot.sid
            );
          },
          (error) => {
            console.log(error);
          }
        );
    },

    toggleMode: function () {
      var mode = "view";
      if (this.get("mode") == "view") {
        mode = "edit";
      } else {
        this.send("doneEditingObject");
      }
      this.set("mode", mode);
      this.get("spacer").setHeight();
    },

    togglePermissions: function () {
      this.set("showPermissions", !this.get("showPermissions"));
    },

    toggleSnapshots: function () {
      this.set("showSnapshots", !this.get("showSnapshots"));
    },

    scrollToObject: function (id, delay) {
      this.scrollToObject(id, delay);
    },

    /*
    / Dashboard Objects Master Date Picker Actions
    /
    */
    saveObjectsPeriod() {
      var data = { period: this.objectsPeriod };
      if (this.objectsPeriod == "custom") {
        if (!this.customObjectsPeriod) {
          this.toast.toast({ message: "You must pick your custom dates" });
          return false;
        } else {
          data.period = this.customObjectsPeriod;
        }
      }
      this.get("ajax")
        .put("/i2/dashboards/" + this.dashboard.sid, data)
        .then(
          () => {
            this.set("pickObjectsPeriod", false);
            this.toast.toast({ message: "Updated. Refreshing your screen.." });
            later(function () {
              window.location.reload();
            }, 800);
          },
          (e) => {
            this.get("toast").toast({ response: e });
          }
        );
    },
    setCustomDate() {
      var from = document.getElementById("customFrom");
      var to = document.getElementById("customTo");
      if (from && to && from.value && to.value) {
        this.set("customObjectsPeriod", from.value + "," + to.value);
      }
    },
    setObjectsPeriod(value) {
      this.set("objectsPeriod", value);
    },
    togglePickObjectsPeriod() {
      this.set("pickObjectsPeriod", !this.pickObjectsPeriod);
    },

    /*
    /  Dashboard Intro Shepherd actions
    */
    dashboardIntro() {
      if (this.mode == "edit") {
        this.send("toggleMode");
      }
      this.set("pop", "dashboardintro");
    },
    afterDashboardIntro() {
      if (this.mode == "view") {
        this.send("toggleMode");
      }
      this.set("pop", "addblocks");
    },
    afterToEdit() {
      let self = this;
      let objects = self.dashboard.objects || [];
      let object = objects.filter(function (o) {
        return o.kind != "text";
      })[0];
      self.send("editObject", object.id);
      later(function () {
        self.set("pop", "toggleblockoptions");
      }, 200);
    },
  },

  createDashboardPdf() {
    let self = this;
    let dashboard = document.getElementById("dashboardView");
    let pages = Math.ceil(dashboard.clientHeight / this.pdfPageHeight);
    let pdfScaleRatio = 8 / pages;
    let pdfScale = pdfScaleRatio < 0.5 ? 0.5 : pdfScaleRatio > 1 ? 1 : 0.5;

    console.log("dashboard height:", dashboard.clientHeight);
    console.log("pages:", pages);
    console.log("pdf scale ratio:", pdfScaleRatio);
    let options = {
      margin: [0.5, 0.375, 0.5, 0.375],
      filename: `${self.dashboard.name} - ${self.user.account.name}.pdf`,
      pagebreak: {
        mode: ["legacy"],
      },
      image: { type: "jpeg" },
      html2canvas: {
        useCORS: true,
        width: this.pdfPageWidth,
        // height: this.pdfPageHeight,
        scale: pdfScale,
      },
      jsPDF: {
        unit: "in",
        format: "letter",
        orientation: "landscape",
      },
    };

    let pdfPromise = html2pdf()
      .set(options)
      .from(dashboard)
      .toPdf()
      .get("pdf")
      .then(function (pdf) {
        let totalPages = pdf.internal.getNumberOfPages();

        for (var i = 1; i <= totalPages; i++) {
          // skip cover page
          if (i === 1) {
            continue;
          }
          pdf.setPage(i);
          pdf.setTextColor(150);
          pdf.setDrawColor(180);
          pdf.setLineWidth(0.5 / 72);
          pdf.line(
            0.375,
            pdf.internal.pageSize.getHeight() - 0.45,
            pdf.internal.pageSize.getWidth() - 0.375,
            pdf.internal.pageSize.getHeight() - 0.45,
            "S"
          );
          pdf.setFontSize(8);
          pdf.text(
            "Page " + i + " of " + totalPages,
            pdf.internal.pageSize.getWidth() - 0.375,
            pdf.internal.pageSize.getHeight() - 0.25,
            "right"
          );
          pdf.text(
            self.reportFooterDisclaimer,
            0.375,
            pdf.internal.pageSize.getHeight() - 0.25
          );
        }
      })
      .catch(function (error) {
        console.log(error);
        self.set("showErrors", true);
      })
      .save();

    // give it a lil prgoress
    this.set("pdfProgress", 25);

    let progressMultiplier = 0.7;

    let progressInterval = setInterval(function () {
      let progress =
        (pdfPromise.progress.val / pdfPromise.progress.n) *
        100 *
        progressMultiplier;
      self.set("pdfProgress", progress);
      progressMultiplier += 0.1;
    }, 100);

    pdfPromise
      .then(() => {
        let progress = (pdfPromise.progress.val / pdfPromise.progress.n) * 100;
        self.set("pdfProgress", progress);
      })
      .finally(() => {
        let progress = (pdfPromise.progress.val / pdfPromise.progress.n) * 100;
        self.set("pdfProgress", progress);
        clearInterval(progressInterval);

        setTimeout(function () {
          self.set("showPdfModal", false);
        }, 1000);
      });
  },

  closeTemplateInstructions() {
    this.set("showTemplateInstructionsSheet", false);
    this.get("windowView").close("rightSideSheet");
  },

  scrollToObject: function (id, delay = 200) {
    later(function () {
      var element = document.getElementById(id);
      if (element) {
        element.scrollIntoView();
      }
    }, delay);
  },

  sortObjectsObserver: observer("dashboard.objects", "mode", function () {
    this.sortObjects();
  }),

  sortObjects: function () {
    var sid = this.get("dashboard.sid");
    var objectRows = document.getElementById("objectGrid");
    var editor = this;
    if (objectRows) {
      Sortable.create(objectRows, {
        animation: 150,
        sort: true,
        handle: ".poisitioning",
        onUpdate: function () {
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
              (response) => {
                // set(editor.get("object"), "rows", response.object.rows);
              },
              () => {}
            );
        },
        onStart: function () {
          document.body.classList.add("dragging-element");
          editor.set("moving", true);
        },
        onEnd: function () {
          document.body.classList.remove("dragging-element");
          editor.set("moving", false);
        },
      });
    }
  },
});
