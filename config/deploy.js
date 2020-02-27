/* eslint-env node */
"use strict";

const VALID_DEPLOY_TARGETS = ["development", "staging", "production"];

module.exports = function(deployTarget) {
  let ENV = {
    build: {}
  };

  if (VALID_DEPLOY_TARGETS.indexOf(deployTarget) === -1) {
    throw new Error("Invalid deploy target " + deployTarget);
  }

  var bucket, region;

  region = "us-east-1";

  var west = deployTarget.includes("-west");

  var appendToBucket = "";

  if (west) {
    appendToBucket = "app.malartu.co.west";
  }
  if (west) {
    region = "us-west-1";
  }

  if (deployTarget === "development") {
    ENV.build.environment = "development";
    // configure other plugins for development deploy target here
  }

  if (deployTarget === "staging") {
    ENV.build.environment = "production";
    // configure other plugins for staging deploy target here
    bucket = "staging.malartu.co";
  }

  if (deployTarget === "production") {
    ENV.build.environment = "production";
    bucket = "beta.malartu.co";
    // configure other plugins for production deploy target here
  }

  bucket = bucket + appendToBucket;

  (ENV["s3-index"] = {
    accessKeyId: process.env["S3_ACCESS_KEY_ID"],
    secretAccessKey: process.env["S3_SECRET_ACCESS_KEY"],
    bucket: bucket,
    region: region,
    allowOverwrite: true
  }),
    (ENV.s3 = {
      accessKeyId: process.env["S3_ACCESS_KEY_ID"],
      secretAccessKey: process.env["S3_SECRET_ACCESS_KEY"],
      bucket: bucket,
      region: region
    });

  // Revision tag of the git commit
  ENV["revision-data"] = { type: "git-commit" };

  // Slack plugin
  ENV.slack = {
    webhookURL: process.env["SLACK_WEBHOOK_URL"],
    channel: "#development",
    username: "Ember Deploy Dude",
    didDeploy: function(context) {
      return function(slack) {
        var start = context.slackStartDeployDate;
        var end = new Date();
        var duration = (end - start) / 1000;
        return slack.notify({
          text: "Deployed Malartu.js to " + deployTarget + " (" + duration + " seconds)"
        });
      };
    }
  };

  // Note: if you need to build some configuration asynchronously, you can return
  // a promise that resolves with the ENV object instead of returning the
  // ENV object synchronously.
  return ENV;
};
