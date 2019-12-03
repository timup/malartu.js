import Mixin from '@ember/object/mixin';
import { inject as service } from '@ember/service';
import { task } from "ember-concurrency";

export default Mixin.create({
  user: service(),
  beforeModel: function(){
    var mixin = this;
    return this.userTask.perform(mixin);
  },
  userTask: task(function*(mixin) {
    let user = yield this.user.setUser();
    if(!user || !user.user.admin){
      mixin.transitionTo('dashboard');
    }
    return user;
  })
});
