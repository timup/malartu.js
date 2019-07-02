import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, find } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | settings/theme view', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.on('myAction', function(val) { ... });

    await render(hbs`{{settings/theme-view}}`);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(hbs`
      {{#settings/theme-view}}
        template block text
      {{/settings/theme-view}}
    `);

    assert.dom('*').hasText('template block text');
  });
});
