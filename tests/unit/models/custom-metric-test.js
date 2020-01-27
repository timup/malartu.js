import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Model | custom metric', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let store = this.owner.lookup('service:store');
    let model = store.createRecord('custom-metric', {});
    assert.ok(model);
  });
});
