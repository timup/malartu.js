import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed, observer, set } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  logs: [],
  url: "/i2/logs",
  didInsertElement: function() {
    this.fetchLogs();
  },
  clientChange: observer("user.filter", function() {
    this.fetchLogs();
  }),
  rows: computed("logs.length", "viewing", function() {
    return this.get("logs").slice(0, this.get("viewing")).map(function(log) {
      var icon = "user";
      if(log.action == "viewed") { icon = "eye"; }
      if(log.action == "updated") { icon = "pen"; }
      if(log.action == "created") { icon = "plus-square"; }
      set(log, "icon",icon);
      return log;
    });
  }),
  fetchLogs: function() {
    this.get("ajax").request(this.url).then((response) => {
      this.set("logs", response.logs);
      var viewing = 5;
      if(response.logs.length < viewing) { viewing = response.logs.length; }
      this.set("viewing", viewing);
    }, ()=> {
    });
  },
  actions: {
    showMore: function() {
      this.set("viewing", this.get("viewing") + 20);
    },
  },
});
