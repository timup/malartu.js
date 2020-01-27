import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Serializer | custom metric', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let store = this.owner.lookup('service:store');
    let serializer = store.serializerFor('custom-metric');

    assert.ok(serializer);
  });

  test('it serializes records', function(assert) {
    let store = this.owner.lookup('service:store');
    let record = store.createRecord('custom-metric', {});

    let serializedRecord = record.serialize();

    assert.ok(serializedRecord);
  });
});
