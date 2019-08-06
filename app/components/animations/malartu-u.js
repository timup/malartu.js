import Component from '@ember/component';
import { inject as service } from '@ember/service';

export default Component.extend({
  user: service(),
  tagName: '',
  width: 100,
  height: 100,
});
