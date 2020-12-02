import EmberRouterScroll from "ember-router-scroll";
import { inject as service } from "@ember/service";
import config from 'malartu-frontend/config/environment';

export default class Router extends EmberRouterScroll {
  location = config.locationType;

  rootURL = config.rootURL;

  @service url;
  
  @service windowView;

  constructor() {
    super(...arguments);
    var router = this;
    this.on('routeDidChange', (transition) => {
      router.url.reloaded();
      var hsq = window._hsq;
      if (hsq) {
        hsq.push([
          "setPath",
          window.location.pathname + window.location.search
        ]);
        hsq.push(["trackPageView"]);
      }
      if(transition.from && transition.to && transition.from.name !== transition.to.name){
        router.windowView.close("rightSideNav");
      }
    });
  }
}

Router.map(function() {
  this.route("admin", function() {
    this.route("clients");
    this.route("clients/show", { path: "clients/:id" });

    this.route("customers");
    this.route("customers/show", { path: "customers/:id" });

    this.route("data_pulls");
    this.route("data_pulls/show", { path: "/data_pulls/:id" });

    this.route("schedules");
    this.route("schedules/show", { path: "schedules/:id" });

    this.route("templates");
    this.route('data_pulls');
    this.route('data_pulls/show', {path: "/data_pulls/:id"});
    this.route('coupons');
    this.route('stats');
    this.route('users');
    this.route("users/show", { path: "users/:id" });
  });

  this.route("consolidate");

  this.route("consolidations");
  this.route("consolidations/show", {
    path: "consolidations/:consolidation_id"
  });

  this.route("dashboard");
  this.route("dashboard/show", { path: "dashboards/:sid" }, function() {
    this.route("permissions");
    this.route("snapshots", { path: "snapshots" }, function() {
      this.route("show", { path: ":snapshot_id" });
    });
  });

  this.route("document-reader", function() {
    this.route("confirm", { path: ":document_id/confirm" });
  });

  this.route("forecasts/show", { path: "forecasts/:sid" });

  this.route("goals", function() {
    this.route("show", { path: ":goal_id" }, function() {
      this.route("edit", { path: "edit" });
      this.route("alerts", { path: "alerts" });
    });
    this.route("alerts/schedule");
  });
  this.route("alerts/confirm", { path: "/goals/:goal_id/alerts/:id" });

  this.route("groupings");
  this.route("groupings/show", { path: "groupings/:grouping_id" });

  this.route("home", { path: "/" });

  this.route("invite");

  this.route("login");

  this.route("metrics", function() {
    // this.route('edit');
  });
  this.route("metrics/show", { path: "metrics/:metric_id" });
  this.route("metrics/edit", { path: "metrics/edit" });

  this.route("notifications");

  this.route("plan");

  this.route("password", function() {
    this.route("forgot");
    this.route("reset");
  });

  this.route("preview", { path: "preview/:element" });

  this.route("schedules", { path: "schedules" });
  this.route("schedules/show", { path: "schedules/:integration" });

  this.route("settings");

  this.route("signup");

  this.route("snapshot", { path: "dashboards/:sid/s/:id" });

  this.route("team");

  this.route("templates");
  this.route("templates/show", { path: "templates/:template_id/:name" });

  this.route("user", function() {
    this.route("settings");
  });

  this.route("setup");
});
