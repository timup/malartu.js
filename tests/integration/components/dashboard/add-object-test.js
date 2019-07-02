import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, find } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | dashboard/add object', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.on('myAction', function(val) { ... });

    await render(hbs`{{dashboard/add-object}}`);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(hbs`
      {{#dashboard/add-object}}
        template block text
      {{/dashboard/add-object}}
    `);

    assert.dom('*').hasText('template block text');
  });
});
