import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, find } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | dashboard/object/code editor', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.on('myAction', function(val) { ... });

    await render(hbs`{{dashboard/object/code-editor}}`);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(hbs`
      {{#dashboard/object/code-editor}}
        template block text
      {{/dashboard/object/code-editor}}
    `);

    assert.dom('*').hasText('template block text');
  });
});
