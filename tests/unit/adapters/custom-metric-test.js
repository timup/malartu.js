import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Adapter | custom metric', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let adapter = this.owner.lookup('adapter:custom-metric');
    assert.ok(adapter);
  });
});
