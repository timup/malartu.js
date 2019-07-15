import Route from '@ember/routing/route';
import NotLoggedIn from 'malartu-frontend/mixins/notloggedin';

export default Route.extend(NotLoggedIn, {
  model: function(route) {
    return route;
  },
});
