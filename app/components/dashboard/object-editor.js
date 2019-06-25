import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  windowView: service(),
  view: "options",
  actions: {
    done: function() {
      this.sendAction("doneEditingObject");
    },
    deleteObject: function () {
      if(!confirm('Are you sure? This action can not be undone')) { return true; } else{
        this.get("ajax").delete("/i2/dashboards/"+this.get("dashboard.sid")+"/objects/"+this.get("object.id")).then((response) => {
          this.set("dashboard.objects", response.objects);
          this.sendAction("doneEditingObject");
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
  }
});
