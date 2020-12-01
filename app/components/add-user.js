import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { later } from '@ember/runloop';

export default Component.extend({
  ajax: service(),
  random: service(),
  user: service(),
  admin: false,
  actions: {
    addUser: function(user) {
      this.addUser(user);
    },
    search: function(value) {
      var component = this;
      var rid = this.random.hex(5);
      component.set("rid", rid);
      later((function() {
        component.findUsers(value, rid);
      }), 400);
    },
  },
  findUsers: function(value, rid) {
    if(this.rid == rid){
      if(value.length > 3) {
        var path = "users";
        if(this.admin) { path = "admins"; }
        this.ajax.request("/i2/"+path+"?filter="+value).then((response) => {
          this.set("users", response.users);
        }, (e)=> {
          this.toast.toast({response: e});
        });
      }
    }
  },
});
