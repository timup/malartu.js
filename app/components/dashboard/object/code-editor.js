import Component from '@ember/component';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  json: computed("object", function() {
    return JSON.stringify(this.get("object"), null, 2);
  }),
  actions: {
    setJSON: function(text) {
      var json = JSON.parse(text);
      var changes = {};
      for (var i = 0; i < Object.keys(json).length; i++) {
        var key = Object.keys(json)[i];
        if(JSON.stringify(json[key]) != JSON.stringify(this.get("object")[key])) {
          changes[key] = json[key];
        }
      }
      var sid = this.get("dashboard.sid");
      this.get('ajax').put('/i2/dashboards/'+sid+'/objects/'+this.get("object.id"), {object: changes}).then((response) => {
        this.set("object", response.object);
        this.set("object.updated", this.get("random").hex(10));
      }, ()=> {
      });
    },
  }
});
