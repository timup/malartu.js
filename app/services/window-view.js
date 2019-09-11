import Service from '@ember/service';
import { computed } from '@ember/object';
import { inject as service } from '@ember/service';

export default Service.extend({
  user: service(),
  router: service(),
  rightSideNav: "closed",
  topNav: "open",
  sidebarSubNav: computed("router.currentRoute.currentURL", "user.user", function() {
    if(!this.user.loggedIn && this.router.currentRoute.name == "snapshot"){
      return "closed";
    }
    return "open";
  }),
  open: function(nav) { this.set(nav, "open"); },
  close: function(nav) { this.set(nav, "close"); },
});
