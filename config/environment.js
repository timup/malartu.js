/* eslint-env node */
'use strict';

module.exports = function(environment) {
  var deployTarget = process.env.DEPLOY_TARGET;
  let ENV = {
    modulePrefix: 'malartu-frontend',
    environment,
    rootURL: '/',
    locationType: 'auto',
    EmberENV: {
      FEATURES: {
        // Here you can enable experimental features on an ember canary build
        // e.g. 'with-controller': true
      },
      EXTEND_PROTOTYPES: {
        // Prevent Ember Data from overriding Date.parse.
        Date: false
      }
    },
    fontawesome: {
      icons: {
        'free-solid-svg-icons': 'all',
        'free-regular-svg-icons': 'all',
      }
    },
    defaultPrefix: 'fas',

    APP: {
      // Here you can pass flags/options to your application instance
      // when it is created
    }
  };

  ENV.APP.environment = deployTarget || "development";

  if (environment === 'development') {
    // ENV.APP.LOG_RESOLVER = true;
    // ENV.APP.LOG_ACTIVE_GENERATION = true;
    // ENV.APP.LOG_TRANSITIONS = true;
    // ENV.APP.LOG_TRANSITIONS_INTERNAL = true;
    // ENV.APP.LOG_VIEW_LOOKUPS = true;
    ENV.APP.backend = "http://localhost:4000";
    ENV.APP.leaf = "http://localhost:3000";
    ENV.APP.websockets = "ws://localhost:4000";
    ENV.APP.stripe_key = "pk_test_xcPJjgDhAsOSc0dUDRT2XIax";
  }

  if (environment === 'test') {
    // Testem prefers this...
    ENV.locationType = 'none';

    // keep test console output quieter
    ENV.APP.LOG_ACTIVE_GENERATION = false;
    ENV.APP.LOG_VIEW_LOOKUPS = false;

    ENV.APP.rootElement = '#ember-testing';
    ENV.APP.autoboot = false;
  }

<<<<<<< Updated upstream
  if (deployTarget === 'staging') {
    ENV.APP.backend = "https://app.staging.malartu.co";
    ENV.APP.leaf = "https://app.staging.malartu.co";
    ENV.APP.websockets = "ws://app.staging.malartu.co";
=======
  if (deployTarget === "staging") {
    ENV.APP.backend = "https://staging.malartu.co";
    ENV.APP.leaf = "https://staging.malartu.co";
    ENV.APP.websockets = "ws://staging.malartu.co";
>>>>>>> Stashed changes
    ENV.APP.stripe_key = "pk_test_X2eRqKhxYMiPDxykfK14Fp9G";
  }

  if (deployTarget === 'production') {
    // here you can enable a production-specific feature
    ENV.APP.backend = "https://app.malartu.co";
    ENV.APP.leaf = "https://app.malartu.co";
    ENV.APP.websockets = "wss://app.malartu.co";
    ENV.APP.stripe_key = "pk_live_5lAPwuWKypZbPo7OO72gvLNq";
  }

  return ENV;
};
