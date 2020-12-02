import Application from "@ember/application";
import Resolver from "ember-resolver";
import loadInitializers from "ember-load-initializers";
import config from "malartu-frontend/config/environment";

import Appsignal from "@appsignal/javascript";
import { installErrorHandler } from "@appsignal/ember";

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  podModulePrefix = config.podModulePrefix;
  Resolver = Resolver;
}

loadInitializers(App, config.modulePrefix);

const appsignal = new Appsignal({
  key: config.APP.appsignal_key,
});

installErrorHandler(appsignal);
