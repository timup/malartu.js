import Route from '@ember/routing/route';

export default Route.extend({
  model(params) {
    return this.get('store').find('document', params.id);
  },
  afterModel(model) {
    this.controllerFor('document-reader').set('status', model.status)
  },
  actions: {
    error: function(error) {
      // TODO - route error callback handling here. Necessary?
      alert(error)
    },
    resetDocumentReader() {
      this.controllerFor('document-reader').set('status', 'start');
      this.transitionTo('document-reader');
    }
  }
});
