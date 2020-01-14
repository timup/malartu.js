import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Component.extend({
  dashboards: service(),
  user: service(),
  allowed: computed("dashboards.owned.length", function() {
    return this.dashboards.owned.map(function(d) {
      return { value: d.sid, label: d.name };
    });
  }),
  actions: {
    chooseDashboard: function() {
      this.onSelect(this.choosenDashboard[0]);
    },
  }
});
