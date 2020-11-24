import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  actions: {
    updateTheme: function(themeID) {
      this.ajax.put("/i2/customer", {theme_id: themeID}).then((response) => {
        set(this.user, "theme", response.customer.theme);
      }, ()=> {
      });
    },
  }
});
