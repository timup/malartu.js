import EmberRouter from "@ember/routing/router";
import RouterScroll from "ember-router-scroll";
import config from "./config/environment";

const Router = EmberRouter.extend(RouterScroll, {
  location: config.locationType,
  rootURL: config.rootURL
});

Router.map(function() {
  this.route("admin", function() {
    this.route("clients");
    this.route("clients/show", { path: "clients/:id" });
    this.route("customers/show", { path: "customers/:id" });
    this.route("customers");
    this.route("schedules/show", { path: "schedules/:id" });
    this.route("schedules");
  });
  this.route("alerts", function() {
    this.route("endpoint", function() {
      this.route("confirm", { path: "/:id" });
    });
  });
  this.route("consolidate");
  this.route("dashboard");
  this.route("dashboard/show", { path: "dashboards/:sid" });
  this.route("dashboard/print", { path: "dashboards/:sid/print" });
  this.route("document-reader", function() {
    this.route("confirm", { path: ":document_id/confirm" });
  });
  this.route("home", { path: "/" });
  this.route("invite");
  this.route("goals", function() {
    this.route("edit", { path: ":id/edit" });
    this.route("alerts", { path: ":id/alerts" });
    this.route("alerts/schedule");
  });
  this.route("grouping");
  this.route("login");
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
  this.route("templates/show", { path: "templates/:template_id" });
  this.route("user", function() {
    this.route("settings");
  });
});

export default Router;
