import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Adapter | schedule account', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let adapter = this.owner.lookup('adapter:schedule-account');
    assert.ok(adapter);
  });
});
