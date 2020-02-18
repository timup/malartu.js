import Component from '@ember/component';

export default Component.extend({
  classNames: ["Malartu-Tabs__Panel"],

  classNameBindings: ["hidden:Malartu-Tabs__Panel--hidden"],

  hidden: false,

  tabID: null,
  
});
