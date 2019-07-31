import Controller from '@ember/controller';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Controller.extend({
  ajax: service(),
  title: computed("model.element", function() {
    var element = this.get("model.element");
    if(element == "data-sources"){
      return "Can your team proactively manage your business?";
    } else if(element == "dashboards"){
      return "Do you know what metrics will lead your team to success?";
    }else{
      return "";
    }
  }),
  description: computed("model.element", function() {
    var element = this.get("model.element");
    if(element == "data-sources"){
      return "No? Well, if you had the Malartu team or growth plans everyone on your team would understand what’s driving success, and what’s leading to failure. Interested?";
    } else if(element == "dashboards"){
      return "Malartu’s templates are built to illuminate specific issues in your business. Each template is influenced by decades of experience working with companies just like you. Interested?";
    }else{
      return "";
    }
  }),
  callToAction: computed("model.element", function() {
    var element = this.get("model.element");
    if(element == "data-sources"){
      return "Talk to a salesperson about Malartu data sources";
    } else if(element == "dashboards"){
      return "Talk to a salesperson about Malartu boards";
    }else{
      return "";
    }
  }),
  actions: {
    send: function(action) {
      this.get("ajax").post("/i2/upsell", { action: action });
    },
  },
});
