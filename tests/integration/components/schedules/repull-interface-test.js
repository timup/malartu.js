import { moduleForComponent, test } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

moduleForComponent('schedules/repull-interface', 'Integration | Component | schedules/repull interface', {
  integration: true
});

test('it renders', function(assert) {
  // Set any properties with this.set('myProperty', 'value');
  // Handle any actions with this.on('myAction', function(val) { ... });

  this.render(hbs`{{schedules/repull-interface}}`);

  assert.equal(this.$().text().trim(), '');

  // Template block usage:
  this.render(hbs`
    {{#schedules/repull-interface}}
      template block text
    {{/schedules/repull-interface}}
  `);

  assert.equal(this.$().text().trim(), 'template block text');
});
