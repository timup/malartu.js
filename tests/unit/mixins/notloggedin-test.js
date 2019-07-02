import EmberObject from '@ember/object';
import NotloggedinMixin from 'frontend/mixins/notloggedin';
import { module, test } from 'qunit';

module('Unit | Mixin | notloggedin', function() {
  // Replace this with your real tests.
  test('it works', function(assert) {
    let NotloggedinObject = EmberObject.extend(NotloggedinMixin);
    let subject = NotloggedinObject.create();
    assert.ok(subject);
  });
});
