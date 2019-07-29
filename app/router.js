import EmberRouter from '@ember/routing/router';
import config from './config/environment';

const Router = EmberRouter.extend({
  location: config.locationType,
  rootURL: config.rootURL
});

Router.map(function() {
  this.route('dashboard');
  this.route('dashboard/show', {path: "dashboards/:sid"});
  this.route('login');
  this.route('home');

  this.route('schedules', {path: "schedules"});
  this.route('schedules/show', {path: "schedules/:integration"});
  this.route('settings');
  this.route('snapshot', {path: "dashboards/:sid/s/:id"});
  this.route('signup');

  this.route('admin', function() {
    this.route('customers/show', {path: "customers/:id"});
    this.route('customers');
  });
  this.route('team');
  this.route('invite');
  this.route('consolidate');

  this.route('document-reader', function () {
    this.route('confirm', {path: ":id/confirm"});
  });
  
  this.route('plan');
  this.route('grouping');

  this.route('password', function() {
    this.route('forgot');
    this.route('reset');
  });
});

export default Router;
