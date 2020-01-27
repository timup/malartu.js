import ApplicationSerializer from './application';

export default ApplicationSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {

    delete payload.plans;

    payload.clients.forEach((client) => {
      client.links = {
        schedules: `/schedules?client_id=${client.id}`,
      };
    });

    return this._super(...arguments);
  },
});
