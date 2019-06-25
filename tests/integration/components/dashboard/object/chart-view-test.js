import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('dashboard/object/chart-view', 'Integration | Component | dashboard/object/chart view', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{dashboard/object/chart-view}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#dashboard/object/chart-view}}
      template block text
    {{/dashboard/object/chart-view}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
