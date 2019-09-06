import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';
export default Controller.extend({
  ajax: service(),
  random: service(),
  user: service(),
  timezones: service(),
  actions: {
    chooseFile: function() {
      var input = document.getElementById("logo");
      input.click();
    },
    updateCustomer: function(field, value) {
      var data = {};
      data[field] = value;
      this.get("ajax").put("/i2/customer", data).then(() => {
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    toggleBilling: function() {
      this.set("showBilling", !this.showBilling);
    },
    upload: function(target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);
      this.ajax.file("/i2/customer/logo", formData).then(response => {
        set(this.get("user.customer"), "logo", response.customer.logo+"?"+this.get("random").hex(5));
      });
    }
  },

});
