import ApplicationAdapter from './application';

export default ApplicationAdapter.extend({
  urlTemplate: "{+host}/custom_metrics{?consolidate}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    consolidate: function(type, id, snapshot) {

      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.consolidation;
      }
    }
  },
});
