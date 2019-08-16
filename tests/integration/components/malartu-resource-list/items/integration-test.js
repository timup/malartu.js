import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | malartu-resource-list/items/integration', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`{{malartu-resource-list/items/integration}}`);

    assert.equal(this.element.textContent.trim(), '');

    // Template block usage:
    await render(hbs`
      {{#malartu-resource-list/items/integration}}
        template block text
      {{/malartu-resource-list/items/integration}}
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
  });
});
