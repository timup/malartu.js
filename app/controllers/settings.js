import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  user: service(),
  timezones: service(),
  actions: {
    updateCustomer: function(field, value) {
      var data = {};
      data[field] = value;
      this.get("ajax").put("/i2/customer", data).then(() => {
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
  },

});
