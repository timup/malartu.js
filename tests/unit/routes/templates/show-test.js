import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Route | templates/show', function(hooks) {
  setupTest(hooks);

  test('it exists', function(assert) {
    let route = this.owner.lookup('route:templates/show');
    assert.ok(route);
  });
});
