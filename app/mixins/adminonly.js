import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Mixin.create({
  user: service(),
  beforeModel: function(){
    var mixin= this;
    later((function() {
      if(!mixin.get('user.user.admin')){
        mixin.transitionTo('dashboard');
      }
    }), 1000);
  }
});
