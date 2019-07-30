import Component from '@ember/component';
import { inject as service } from '@ember/service';
import { computed, observer } from '@ember/object';

export default Component.extend({
  ajax: service(),
  user: service(),
  action: "viewed",
  logs: [],
  didInsertElement: function() {
    this.fetchLogs();
  },
  clientChange: observer("user.filter", function() {
    this.fetchLogs();
  }),
  fetchLogs: function() {
    this.get("ajax").request("/i2/logs?class="+this.get("class")+"&action="+this.get("action")).then((response) => {
      this.set("logs", response.logs);
    }, (e)=> {
      this.get("toast").toast({response: e});
    });
  },
  stats: computed("logs.length", function() {
    var logs = this.get("logs");
    var grouped = this.groupByUser(logs);
    grouped = Object.keys(grouped).map(function(key) {
      return {user: key, count: grouped[key].length, logs: grouped[key]};
    }).sort(function(log) { return log.count; });
    console.log(grouped);
    return grouped;
  }),
  groupByUser: function(xs) {
    return xs.reduce(function(rv, x) {
      (rv[x.user.email] = rv[x.user.email] || []).push(x);
      return rv;
    }, {} );
  }
});
