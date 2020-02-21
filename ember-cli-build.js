/* eslint-env node */
"use strict";

const EmberApp = require("ember-cli/lib/broccoli/ember-app");

module.exports = function(defaults) {
  let app = new EmberApp(defaults, {
    "ember-cli-babel": {
      includePolyfill: true
    },
    svgJar: {
      inline: {
        copypastaGen: assetId => `{{malartu-icon source="${assetId}"}}`,
        optimizer: {
          removeDimensions: true
        }
      },
      sourceDirs: [
        "node_modules/@shopify/polaris-icons/images/",
        "public/assets/icons/"
      ]
    },
    babel: {
      // plugins: ["transform-object-rest-spread"],
    }
  });
  app.import("vendor/ember/ember-template-compiler.js");
  app.import("vendor/mousetrap.min.js");
  app.import("vendor/pikaday.min.js");
  app.import("node_modules/sortablejs/Sortable.min.js");
  app.import("node_modules/shepherd.js/dist/js/shepherd.min.js");

  // Use `app.import` to add additional libraries to the generated
  // output files.
  //
  // If you need to use different assets in different
  // environments, specify an object as the first parameter. That
  // object's keys should be the environment name and the values
  // should be the asset to use in that environment.
  //
  // If the library that you are including contains AMD or ES6
  // modules that you would like to import into your application
  // please specify an object with the list of modules as keys
  // along with the exports of each module as its value.

  return app.toTree();
};
