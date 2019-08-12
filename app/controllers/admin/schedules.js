import Controller from '@ember/controller';
import { computed } from '@ember/object';

export default Controller.extend({
  actions: {
    viewSchedule: function(id) {
      this.transitionToRoute("/admin/schedules/"+id);
    },
  },
  scheduleList: computed("model.schedules.length", function() {
    return (this.get("model.schedules") || []).map(function(s) {
      var active = "deactive";
      if(s.active) { active = "active"; }
      s.message = s.integration + " - " + active;
      return s;
    });
  })
});
