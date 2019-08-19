import Controller from '@ember/controller';
import { computed } from '@ember/object';

export default Controller.extend({
  actions: {
    viewClient: function(id) {
      this.transitionToRoute("/admin/clients/"+id);
    },
  },
  clientList: computed("model.clients.length", function() {
    return (this.get("model.clients") || []).map(function(s) {
      var active = "deactive";
      if(s.active) { active = "active"; }
      s.message = s.name + " - " + active;
      return s;
    });
  })
});
