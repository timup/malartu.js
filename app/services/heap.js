import Service from "@ember/service";
import { get, set } from "@ember/object";
import { assert } from "@ember/debug";
import { run } from "@ember/runloop";
import config from 'malartu-frontend/config/environment';

export default Service.extend({
  _heap: null,

  init() {
    this._super(...arguments);
    this.checkForHeap();
  },

  checkForHeap() {
    try {
      run(() => set(this, "_heap", window && window.heap));
      if (!get(this, "_heap")) {
        run.later(this, "checkForHeap", 500);
      }
    } catch (e) {
      assert("Heap window object not initialized!");
    }
  },

  track(...args) {
    try {
      get(this, "_heap").track(args);
    } catch (e) {
      assert("Heap track event failed!");
    }
  },

  addUserProperties(userProperties = {}) {
    try {
      get(this, "_heap").addUserProperties(userProperties);
    } catch (e) {
      assert("Heap addUserProperties failed!");
    }
  },

  addEventProperties(eventProperties = {}) {
    try {
      get(this, "_heap").addEventProperties(eventProperties);
    } catch (e) {
      assert("Heap addEventProperties failed!");
    }
  },

  removeEventProperties(eventProperty) {
    try {
      get(this, "_heap").removeEventProperty(eventProperty);
    } catch (e) {
      assert("Heap removeEventProperty failed!");
    }
  },

  clearEventProperties() {
    try {
      get(this, "_heap").clearEventProperties();
    } catch (e) {
      assert("Heap clearEventProperties failed!");
    }
  },

  identify(id) {
    if (config.APP.environment == "production") {
      try {
        get(this, "_heap").identify(id);
      } catch (e) {
        assert("Heap identify event failed!");
      }
    }
  }
});
