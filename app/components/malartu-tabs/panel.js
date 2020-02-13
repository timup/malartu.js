import Component from '@ember/component';

export default Component.extend({
  classNames: ["Malartu-Tabs-Panel"],

  classNameBindings: ["hidden:Malartu-Tabs-Panel--hidden"],

  hidden: false,

  tabID: null,
  
  
});
