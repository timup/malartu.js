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
      var rid = this.get("random").hex(5);
      component.set("rid", rid);
      later((function() {
        component.findUsers(value, rid);
      }), 400);
    },
  },
  findUsers: function(value, rid) {
    if(this.get("rid") == rid){
      if(value.length > 3) {
        var path = "users";
        if(this.get("admin")) { path = "admins"; }
        this.get("ajax").request("/i2/"+path+"?filter="+value).then((response) => {
          this.set("users", response.users);
        }, (e)=> {
          this.get('toast').toast({response: e});
        });
      }
    }
  },
});
