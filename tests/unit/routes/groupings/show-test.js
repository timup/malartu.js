import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Route | groupings/show', function(hooks) {
  setupTest(hooks);

  test('it exists', function(assert) {
    let route = this.owner.lookup('route:groupings/show');
    assert.ok(route);
  });
});
