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
    this.ajax.request("/i2/logs?class="+this["class"]+"&action="+this.action).then((response) => {
      this.set("logs", response.logs);
    }, ()=> {
    });
  },
  stats: computed("logs.length", function() {
    var logs = this.logs;
    var grouped = this.groupByUser(logs);
    grouped = Object.keys(grouped).map(function(key) {
      return {user: key, count: grouped[key].length, logs: grouped[key]};
    }).sort(function(log) { return log.count; });
    return grouped;
  }),
  groupByUser: function(xs) {
    return xs.reduce(function(rv, x) {
      (rv[x.user.email] = rv[x.user.email] || []).push(x);
      return rv;
    }, {} );
  }
});
