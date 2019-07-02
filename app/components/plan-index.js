import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Component.extend({
  ajax: service(),
  essential: computed("plans", function() {
    return this.get("plans").filter(function(plan) {
      return plan.name == "Essential";
    })[0];
  }),
  team: computed("plans", function() {
    this.get("plans").filter(function(plan) {
      return plan.name == "Team";
    });
  }),
  didInsertElement: function() {
    this.get("ajax").request("/i2/plans").then((response) => {
      this.set("plans", response.plans);
    }, ()=> {
    });
  },
  actions: {
    showPlan: function(id) {
      this.set("showingPlan", id);
    },
  }
});
