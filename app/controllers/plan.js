import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { computed } from '@ember/object';

export default Controller.extend({
  user: service(),
  queryParams: ["nextRoute"],
  actions: {
    complete: function() {
      if(this.nextRoute){
        window.location.replace("/"+ decodeURIComponent(this.nextRoute));
      }else{
        window.location.replace("/dashboard");
      }
    },
    openOrgHelp() {
      window.open('https://help.malartu.co/knowledge/what-are-organizations-and-workspaces', '_blank')
    }
  },
  presentCosts: computed("modal.costs.@each", function() {
    if(this.model.costs) {
      return this.model.costs.filter(function(cost) {
        return cost.count > 0;
      });
    }else{
      return [];
    }
  })
});
