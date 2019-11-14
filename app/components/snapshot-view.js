import Component from "@ember/component";
import { inject as service } from "@ember/service";
import { computed } from "@ember/object";
import { set } from "@ember/object";
import moment from "moment";

export default Component.extend({
  ajax: service(),
  router: service(),
  toast: service(),
  user: service(),
  loaded: false,

  createdAt: computed("snapshot", function() {
    if (this.snapshot) {
      return moment(this.snapshot.created_at).format("LLL");
    } else {
      return "";
    }
  }),

  didInsertElement: function() {
    this.get("ajax")
      .request(
        "/i2/dashboards/" +
          this.get("model.sid") +
          "/snapshots/" +
          this.get("model.id")
      )
      .then(
        response => {
          this.set("snapshot", response.snapshot);
          this.set("goals", response.snapshot.goals);
          this.set("view", response.view);
          this.get("user").set("theme", response.theme);
          if (this.user && this.user.customer) {
            set(this.user.customer, "subdomain", response.customer.subdomain);
          } else {
            set(this.user, "customer", response.customer);
          }
          this.set("loaded", true);
        },
        () => {
          this.set("loaded", true);
        }
      );
  },

  actions: {
    delete: function() {
      if (!confirm("Are you sure? This action can not be undone")) {
        return true;
      } else {
        var path =
          "/i2/dashboards/" +
          this.get("model.sid") +
          "/snapshots/" +
          this.get("model.id");
        this.get("ajax")
          .delete(path)
          .then(
            () => {
              this.get("router").transitionTo(
                "/dashboards/" + this.get("model.sid")
              );
            },
            () => {}
          );
      }
    },
    makePublic: function(isPublic) {
      var path =
        "/i2/dashboards/" +
        this.get("model.sid") +
        "/snapshots/" +
        this.get("model.id");
      this.get("ajax")
        .put(path, { snapshot: { public: isPublic } })
        .then(
          response => {
            var state = "private";
            if (response.snapshot.public) {
              state = "public";
            }
            set(this.get("snapshot"), "public", response.snapshot.public);
            this.get("toast").toast({ message: "Made " + state });
          },
          () => {}
        );
    }
  },

  willDestroyElement: function() {
    // this.get("user").set("theme", this.previous.theme);
    // set(this.user.customer, "subdomain", this.previous.subdomain);
    this.user.setUser();
  }
});
