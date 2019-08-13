import Service from '@ember/service';

export default Service.extend({
  rightSideNav: "closed",
  sidebarSubNav: "open",
  topNav: "open",
  open: function(nav) { this.set(nav, "open"); },
  close: function(nav) { this.set(nav, "close"); },
});
