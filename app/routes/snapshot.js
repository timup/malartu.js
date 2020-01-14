import Route from '@ember/routing/route';

export default Route.extend({
  model: function(params) {
    return {
      id: params.id,
      sid: params.sid
    };
  },
});
