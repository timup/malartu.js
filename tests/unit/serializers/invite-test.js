import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Serializer | invite', function(hooks) {
  setupTest(hooks);

  // Replace this with your real tests.
  test('it exists', function(assert) {
    let store = this.owner.lookup('service:store');
    let serializer = store.serializerFor('invite');

    assert.ok(serializer);
  });

  test('it serializes records', function(assert) {
    let store = this.owner.lookup('service:store');
    let record = store.createRecord('invite', {});

    let serializedRecord = record.serialize();

    assert.ok(serializedRecord);
  });
});
