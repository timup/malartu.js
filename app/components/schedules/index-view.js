import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { observer } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  bar: "schedule",
  clientChange: observer("user.filter", function() {
    this.fetchSchedules();
  }),
  didInsertElement: function() {
    this.fetchSchedules();
  },
  fetchSchedules: function() {
    this.get("ajax").request("/i2/schedules?"+this.get("user.filter")).then((resp) => {
      this.set("schedules", resp.schedules);
      var active = resp.schedules.filter(function(s) { return s.active; });
      this.set("activeSchedules", active.mapBy("integration"));
      this.set("integrationGroups", resp.integrations);
    }, ()=> {
    });
  },
});
