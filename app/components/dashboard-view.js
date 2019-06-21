import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  router: service(),
  dashboards: service(),
  windowView: service(),
  loaded: false,

  mode: "view", // view or edit
  didInsertElement: function() {
    var component = this;
    var dashboard = this.get("dashboards.dashboards").filter(function(d) {
      return d.sid == component.get("sid");
    })[0];
    if(dashboard){
      this.set("dashboard", dashboard);
      this.get('ajax').request('/i2/dashboards/'+dashboard.sid+'/objects').then((response) => {
        set(this.get("dashboard"), "objects", response.objects);
        this.set("loaded", true);
      }, (error)=> {
        console.warn(error);
        this.set("loaded", true);
      });
    }else{
      console.warn("No Dashboard found", component.get("sid"));
    }
  },
  actions: {
    addNewObject: function() {
      var sid = this.get("dashboard.sid");
      this.get('ajax').post('/i2/dashboards/'+sid+'/objects').then((response) => {
        var object = response.object;
        this.get("dashboard.objects").pushObject(object);
        this.set("editingObject", object);
        this.get("windowView").open("rightSideNav");
      }, (error)=> {
        console.warn(error);
      });
    },
    editObject: function(id) {
      var object = this.get("dashboard.objects").filter(function(o) {
        return id == o.id;
      })[0];
      console.log(object);
      this.set("editingObject", object);
      this.get("windowView").open("rightSideNav");
    },

    setName: function(name) {
      if(this.get("dashboard.name") != name) {
        this.get('ajax').put("/i2/dashboards/"+this.get("dashboard.sid"), { name: name }).then((response) => {
console.log(response);
          this.get("dashboards").update(this.get("dashboard"), response.dashboard);
        }, ()=> {
        });
      }
    },
    toggleMode: function() {
      var mode = "view";
      if(this.get("mode") == "view") { mode = "edit"; }
      this.set("mode", mode);
    },
  }
});
