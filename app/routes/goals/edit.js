import Route from '@ember/routing/route';

export default Route.extend({
  model: function(params) {
    // return this.store.peekRecord('goal', params.id)
    return {
      id: 1,
      customer_id: 1,
      display_increment: "monthly",
      green: 30000.0,
      metric_uid: "arr-custommetric",
      name: "ARR",
      operator: "greater",
      red: 20000.0,
      values_set: true,
      rid: "123456",
      alerts: [{name: "Tim"},{name: "David"}, {name: "Slack - #Marketing"}, {name: "Email"}, {name: "Tim - Phone"}]
    }
  }
});
