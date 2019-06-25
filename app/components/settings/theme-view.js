import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  didInsertElement: function() {
    this.get("ajax").request("/i2/themes").then((r) => {
      this.set("themes", r.themes);
    }, ()=> {
    });
  },
  actions: {
    updateTheme: function(themeID) {
      this.get("ajax").put("/i2/customer", {theme_id: themeID}).then((response) => {
        set(this.get("user"), "theme", response.customer.theme);
      }, ()=> {
      });
    },
  }
});
