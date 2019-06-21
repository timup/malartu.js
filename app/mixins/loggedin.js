import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';

export default Mixin.create({
  user: service(),
  beforeModel: function(){
    console.log(this.get('user.loggedIn'));
    if(this.get('user.loggedIn')){
      this.transitionTo('dashboard');
    }
  }
});
