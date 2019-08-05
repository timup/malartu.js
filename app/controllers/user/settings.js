import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Controller.extend({
  ajax: service(),
  random: service(),
  toast: service(),
  user: service(),
  actions: {
    chooseFile: function() {
      var input = document.getElementById("logo");
      input.click();
    },
    toggleChangingPassword: function() {
      this.set("changingPassword", !this.get("changingPassword"));
    },
    updateField: function(field, value) {
      var data = {};
      data[field] = value;
      this.get("ajax").put("/leaf/users", { user: data }, true).then(() => {
        set(this.get("user.user"), field, value);
        this.get('toast').toast({message: "Updated"});
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    updatePassword: function() {
      var data = {
        password: document.getElementById('password').value,
        password_confirmation: document.getElementById('password_confirmation').value,
        existing_password: document.getElementById('existing_password').value
      };
      this.get("ajax").put("/leaf/users", { user: data }, true).then(() => {
        this.get('toast').toast({message: "Updated"});
      }, (e)=> {
        this.get("toast").toast({response: e});
      });
    },
    upload: function(target) {
      var formData = new FormData();
      formData.append("file", target.files[0]);

      this.ajax.file("/i2/user/logo", formData).then(response => {
        set(this.get("user.user"), "logo", response.user.logo+"?"+this.get("random").hex(5));
      });
    }
  }
});
