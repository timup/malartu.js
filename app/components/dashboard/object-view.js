import Component from '@ember/component';
import { computed, set } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  tagName: '',
  data: computed('dashboardData', function() {
    if(this.get('dashboardData')){
      var objectID = this.get("object.id");
      return this.get('dashboardData').filter(function(d) {
        return d.id == objectID;
      })[0];
    }else{
      return null;
    }
  }),
  actions: {
    editObject: function(id) { this.sendAction("editObject", id); },
    sizeUp: function() {
      var size = this.get("object.size");
      console.log(size);
      if (size < 5) { this.saveField("size", size + 1); }
    },
    sizeDown: function() {
      var size = this.get("object.size");
      console.log(size);
      if (size > 1) { this.saveField("size", size - 1); }
    },
  },
  saveField: function(field, value) {
    var sid = this.get("dashboard.sid");
    var object = {};
    object[field] = value;
    var data = { object: object };
    this.get('ajax').put('/i2/dashboards/'+sid+'/objects/'+this.get("object.id"), data).then((response) => {
      console.log(response);
      set(this.get("object"), field, response.object[field]);
    }, ()=> {
    });
  }
});
