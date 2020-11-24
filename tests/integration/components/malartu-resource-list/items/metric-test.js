import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';

module('Integration | Component | malartu-resource-list/items/metric', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.set('myAction', function(val) { ... });

    await render(hbs`<MalartuResourceList::Items::Metric />`);

    assert.equal(this.element.textContent.trim(), '');

    // Template block usage:
    await render(hbs`
      <MalartuResourceList::Items::Metric>
        template block text
      </MalartuResourceList::Items::Metric>
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
  });
});
