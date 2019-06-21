import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';

export default Mixin.create({
  user: service(),
  beforeModel: function(){
    if(!this.get('user.loggedIn')){
      this.transitionTo('login', { queryParams: { to: this.get('router.url') }});
    }
  }
});
