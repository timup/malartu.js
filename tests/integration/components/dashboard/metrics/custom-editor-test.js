import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('dashboard/metrics/custom-editor', 'Integration | Component | dashboard/metrics/custom editor', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{dashboard/metrics/custom-editor}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#dashboard/metrics/custom-editor}}
      template block text
    {{/dashboard/metrics/custom-editor}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
