import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, find } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | schedules/schedule interface', function(hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function(assert) {
    // Set any properties with this.set('myProperty', 'value');
    // Handle any actions with this.on('myAction', function(val) { ... });

    await render(hbs`{{schedules/schedule-interface}}`);

    assert.dom('*').hasText('');

    // Template block usage:
    await render(hbs`
      {{#schedules/schedule-interface}}
        template block text
      {{/schedules/schedule-interface}}
    `);

    assert.dom('*').hasText('template block text');
  });
});
