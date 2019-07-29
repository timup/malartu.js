import Component from '@ember/component';
import layout from '../../../templates/components/malartu-page/header/action-group';

export default Component.extend({
  classNames: ['Malartu-Header-ActionGroup'],

  layout,

  title: null,
  icon: null,
  groupActions: null,
  details: null,
});
