import ApplicationAdapter from './application';
import UrlTemplates from "ember-data-url-templates";

export default ApplicationAdapter.extend(UrlTemplates, {
  urlTemplate: '{+host}/goals/{goalId}/alerts',
  
  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  urlSegments: {
    goalId: function(type, id, snapshot, query) {
      return query.goalId;
    },
  },

});
