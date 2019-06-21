import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  ajax: service(),
  user: service(),
  didInsertElement: function() {
    var data = {};
    if(this.get("key") == "customer_id") {
      data = this.get("key") +"="+ this.get("user.customer_id");
    }
    this.get('ajax').request('/i2/schedules/'+this.get("integration")+"?"+data).then((resp) => {
      console.log(resp);
      this.set("schedule", resp.schedule)
    }, ()=> {
    });
  },
});
