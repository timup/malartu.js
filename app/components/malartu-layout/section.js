import Component from '@ember/component';
import layout from '../../templates/components/malartu-layout/section';

export default Component.extend({
  classNames: ['Malartu-Layout__Section'],
  classNameBindings: [
    'secondary:Malartu-Layout__Section--secondary',
    'fullWidth:Malartu-Layout__Section--fullWidth',
    'oneHalf:Malartu-Layout__Section--oneHalf',
    'oneThird:Malartu-Layout__Section--oneThird',
    'navigation:Malartu-Layout__Section--navigation',
    'sticky:Malartu-Layout__Section--sticky'
  ],

  layout,

  text: null,
  secondary: false,
  fullWidth: false,
  oneHalf: false,
  oneThird: false,
  navigation: false,
  sticky: false,
});
