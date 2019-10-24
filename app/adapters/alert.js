import ApplicationAdapter from './application';
import UrlTemplates from "ember-data-url-templates";

export default ApplicationAdapter.extend(UrlTemplates, {
  urlTemplate: '{+host}/goals/{goalId}/alerts{/id}',
  
  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    goalId: function(type, id, snapshot, query) {

      if (query && query.goalId) {
        return query.goalId;
      } else {
        return snapshot.belongsTo('goal').id
      }
    },
  },

});
