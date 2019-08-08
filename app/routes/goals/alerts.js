import Route from '@ember/routing/route';
import notLoggedIn from "../../mixins/notloggedin";
import { inject as service } from "@ember/service";

export default Route.extend(notLoggedIn, {
  toast: service(),
  model(params) {
    let goal = this.store.peekRecord('goal', params.id);
    return goal.get('alerts')
  }
});
