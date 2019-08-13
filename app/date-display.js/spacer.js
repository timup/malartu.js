import Service from '@ember/service';
import { later } from '@ember/runloop';

export default Service.extend({
  setHeight: function() {
    later((function() {
      var spacer = document.getElementById("addObjectSpacer");
      var addObjects = document.getElementById("dashboardAddObjects");
      if(spacer){
        if(addObjects && addObjects.offsetHeight){
          spacer.style.height = addObjects.offsetHeight + 'px';
        }else{
          spacer.style.height = '10px';
        }
      }
    }), 100);
  },
});
