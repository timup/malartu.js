import Component from '@ember/component';
import layout from '../../templates/components/malartu-form-layout/item';

export default Component.extend({
  classNames: ['Malartu-FormLayout__Item'],

  layout,

  'data-test-form-layout-item': true,
});
