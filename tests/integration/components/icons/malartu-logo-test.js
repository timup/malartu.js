import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('icons/malartu-logo', 'Integration | Component | icons/malartu logo', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{icons/malartu-logo}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#icons/malartu-logo}}
      template block text
    {{/icons/malartu-logo}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
