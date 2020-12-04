import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Route | metrics/custom', function(hooks) {
  setupTest(hooks);

  test('it exists', function(assert) {
    let route = this.owner.lookup('route:metrics/custom');
    assert.ok(route);
  });
});
