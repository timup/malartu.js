import ApplicationAdapter from './application';
import { inject as service } from '@ember/service';
import UrlTemplates from "ember-data-url-templates";

export default ApplicationAdapter.extend(UrlTemplates, {
  user: service(),

  findAllUrlTemplate: "{+host}/invites{?client_id}",

  // eslint-disable-next-line ember/avoid-leaking-state-in-ember-objects
  
  // urlSegments: {
  //   client_id: function() {
  //     return this.user.clientId;
  //   }
  // }
});
