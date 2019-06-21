import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  windowView: service(),
  view: "options",
  actions: {
    flipEdit: function() {
      console.log(this.get("view"));
      if(this.get("view") == "options"){
        this.set("view", "JSON");
      }else{
        this.set("view", "options");
      }
    },
  }
});
