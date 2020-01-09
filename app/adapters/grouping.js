import ApplicationAdapter from './application';

export default ApplicationAdapter.extend({
  urlTemplate: "{+host}/groupings",

  findAllUrlTemplate: "{+host}/custom_metrics/pluck{?by}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    by: function(type, id, snapshot) {
      return "grouping"
    }
  }
});
