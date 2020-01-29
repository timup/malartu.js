import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";

export default Component.extend({
  ajax: service(),

  router: service(),

  toast: service(),

  user: service(),

  windowView: service(),

  view: "options",

  forecast: false,

  objectData: computed("dashboardData.length", function() {
    if (this.get("dashboardData")) {
      var objectID = this.get("object.id");
      return this.get("dashboardData").filter(function(d) {
        return d.id == objectID;
      })[0];
    } else {
      return null;
    }
  }),

  didInsertElement: function() {
    var editor = this;
    document.onkeydown = function(e) {
      if (e.key == "Escape") {
        editor.send("done");
      }
    };
    if (this.user.user.admin) {
      Mousetrap.bind("j s o n", function() {
        editor.send("flipEdit");
      });
    }
  },
  willDestroyElement: function() {
    Mousetrap.unbind("j s o n");
  },

  actions: {
    done: function() {
      this.doneEditingObject();
      this.set("pickDashboard", false);
      document.onkeyup = null;
    },
    copyObject: function() {
      this.set("pickDashboard", !this.get("pickDashboard"));
    },
    copyObjectTo: function(selected) {
      var dashboard = selected[0];
      var object = {};
      object.id = null;
      object = Object.assign(object, this.get("object"));
      this.get("ajax")
        .post("/i2/dashboards/" + dashboard + "/objects", { object: object })
        .then(
          response => {
            this.doneEditingObject();
            this.get("toast").toast({ message: "Copied Object" });
            if (this.get("dashboard.sid") == dashboard) {
              // TODO: move to object
              this.get("objects").pushObject(response.object);
              this.getMetrics(this.get(response.object.id)); // fetch metrics
              this.scrollToObject(response.object.id, 200);
            } else {
              this.router.transitionTo("/dashboards/" + dashboard);
              this.scrollToObject(response.object.id, 600);
            }
          },
          e => {
            this.get("toast").toast({ response: e });
          }
        );
    },
    deleteObject: function() {
      if (!confirm("Are you sure? This action can not be undone")) {
        return true;
      } else {
        this.get("ajax")
          .delete(
            "/i2/dashboards/" +
              this.get("dashboard.sid") +
              "/objects/" +
              this.get("object.id")
          )
          .then(
            response => {
              this.set("objects", response.objects);
              this.send("done");
            },
            () => {}
          );
      }
    },
    flipEdit: function() {
      if (this.get("view") == "options") {
        this.set("view", "JSON");
      } else {
        this.set("view", "options");
      }
    },
    editObject: function(id) {
      this.editObject(id);
    },
    getMetrics: function(filter) {
      this.getMetrics(filter);
    }
  }
});
