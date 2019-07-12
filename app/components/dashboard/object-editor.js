import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  windowView: service(),
  view: "options",
  didInsertElement: function () {
    var editor = this;
    document.onkeyup = function(e) {
      console.log(e);
      if(e.key == "Escape"){ editor.send("done"); }
    };
  },

  actions: {
    done: function() {
      this.sendAction("doneEditingObject");
      document.onkeyup = null;
    },
    deleteObject: function () {
      if(!confirm('Are you sure? This action can not be undone')) { return true; } else{
        this.get("ajax").delete("/i2/dashboards/"+this.get("dashboard.sid")+"/objects/"+this.get("object.id")).then((response) => {
          this.set("dashboard.objects", response.objects);
          this.send("done");
        }, ()=> {
        });
      }
    },
    flipEdit: function() {
      if(this.get("view") == "options"){
        this.set("view", "JSON");
      }else{
        this.set("view", "options");
      }
    },
    getMetrics: function(filter) { this.getMetrics(filter); },
  }
});
