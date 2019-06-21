import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('dashboard/object/option-editor', 'Integration | Component | dashboard/object/option editor', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{dashboard/object/option-editor}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#dashboard/object/option-editor}}
      template block text
    {{/dashboard/object/option-editor}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
