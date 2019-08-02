import Route from '@ember/routing/route';
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  afterModel: function() {
    this.transitionTo("dashboard");
  },
});
