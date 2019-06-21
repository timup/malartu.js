import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('metrics/by-integration', 'Integration | Component | metrics/by integration', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{metrics/by-integration}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#metrics/by-integration}}
      template block text
    {{/metrics/by-integration}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
