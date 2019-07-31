import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Controller | notifications', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let controller = this.owner.lookup('controller:notifications');
    assert.ok(controller);
  });
});
