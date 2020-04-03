import Controller from '@ember/controller';
import { inject as service } from '@ember/service';

export default Controller.extend({

  user: service(),

  windowView: service(),

  darkBackground: false,

});
