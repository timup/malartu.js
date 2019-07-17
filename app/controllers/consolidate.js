import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  user: service(),
  mode: "consolidate", // consolidate groupint
  actions: {
    setMode: function(mode) { this.set("mode", mode); },
  }
});
