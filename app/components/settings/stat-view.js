import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';
export default Component.extend({
  ajax: service(),
  user: service(),
  clientChange: observer("user.filter", function() {
    this.fetchStats();
  }),
  didInsertElement: function() {
    this.fetchStats();
  },
  fetchStats: function() {
    this.get("ajax").request("/i2/customer/stats?"+this.get("user.filter")).then((response) => {
      console.log(response);
      this.set("stats", response);
    }, ()=> {
    });
  },
});
