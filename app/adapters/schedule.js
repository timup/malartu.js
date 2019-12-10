import ApplicationAdapter from './application';

export default ApplicationAdapter.extend({
  urlTemplate: "{+host}/schedules{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    client_id: function(type, id, snapshot) {
      if (snapshot.adapterOptions) {
        return snapshot.adapterOptions.client_id;
      }
    }
  }
});
