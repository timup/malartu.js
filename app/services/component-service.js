import Service from '@ember/service';
import Component from '@ember/component'
import { getOwner, setOwner } from '@ember/application'

export default Service.extend({
  init() {
    this._super(...arguments);
    let owner = getOwner(this);
    owner.register('component:-renderer', Component);
  },
  render(template, context) {
    let owner = getOwner(this);
    let ComponentFactory = owner.factoryFor('component:-renderer');
    let component = ComponentFactory.create({
      layout: Ember.HTMLBars.compile(template),
    });
    component.setProperties(context)
    return component;
  }
});
