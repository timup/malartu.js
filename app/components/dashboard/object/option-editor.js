import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  actions: {
    setField: function(field, value) { this.saveField(field, value); },
    setKind: function(value) { this.saveField('kind', value); },
    setName: function(value) { this.saveField('name', value); },
    setPeriod: function(value) { this.saveField('period', value); },
    setIncrement: function(value) { this.saveField('display_increment', value); },
  },
  saveField: function(field, value) {
    var sid = this.get("dashboard.sid");
    var object = {};
    object[field] = value;
    var data = { object: object };
    this.get('ajax').put('/i2/dashboards/'+sid+'/objects/'+this.get("object.id"), data).then((response) => {
      set(this.get("object"), field, response.object[field]);
    }, ()=> {
    });
  },
});
