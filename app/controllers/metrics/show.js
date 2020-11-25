import Controller from '@ember/controller';
import { observer } from '@ember/object';
import { later } from '@ember/runloop';
import { inject as service } from '@ember/service';

export default Controller.extend({
  
  // user: service(),

  // show: true,

  // isIndex: false,

  // accountChange: observer("user.filter", function() {
  //   let self = this;
  //   self.set("show", false);
  //   later((function() {
  //     self.set("show", true);
  //   }), 100);
  // })
});
