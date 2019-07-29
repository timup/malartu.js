import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Route | password/forgot', function(hooks) {
  setupTest(hooks);

  test('it exists', function(assert) {
    let route = this.owner.lookup('route:password/forgot');
    assert.ok(route);
  });
});
