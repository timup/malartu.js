import Component from '@ember/component';
import { computed } from '@ember/object';
import { htmlSafe } from '@ember/string';
import { isNone } from '@ember/utils';
import layout from '../../templates/components/malartu-data-table/cell';

export default Component.extend({
  tagName: '',

  layout,

  /**
   * @property height
   * @type {Number}
   * @public
   */
  height: null,

  /**
   * @property text
   * @type {String|Component}
   * @public
   */
  text: null,

  /**
   * @property contentType
   * @type {String}
   * @public
   */
  contentType: null,

  /**
   * @property fixed
   * @type {boolean}
   * @default false
   * @public
   */
  fixed: false,

  /**
   * @property truncate
   * @type {boolean}
   * @default false
   * @public
   */
  truncate: false,

  /**
   * @property header
   * @type {boolean}
   * @default false
   * @public
   */
  header: false,

  /**
   * @property total
   * @type {boolean}
   * @default false
   * @public
   */
  total: false,

  /**
   * @property footer
   * @type {boolean}
   * @default false
   * @public
   */
  footer: false,

  /**
   * @property editable
   * @type {boolean}
   * @default false
   * @public
   */
  editable: false,

  /**
   * @property editing
   * @type {boolean}
   * @default false
   * @public
   */
  editing: false,

  /**
   * @property sorted
   * @type {boolean}
   * @default false
   * @public
   */
  sorted: false,

  /**
   * @property sortable
   * @type {boolean}
   * @default false
   * @public
   */
  sortable: false,

  /**
   * @property sortDirection
   * @type {String}
   * @public
   */
  sortDirection: null,

  /**
   * @property defaultSortDirection
   * @type {String}
   * @public
   */
  defaultSortDirection: null,

  /**
   * @property onSort
   * @type {function}
   * @default no-op
   * @public
   */
  onSort() {},

  /**
   * @property onSort
   * @type {function}
   * @default no-op
   * @public
   */
  onCellChange() {},

  /**
   * @property onClick
   * @type {function}
   * @public
   */
  onClick: function(event) {
    this.set('editing', true);
    return event.stopPropagation();
  },

  /**
   * @property cellClassNames
   * @type {String}
   * @private
   */
  cellClassNames: computed(
    'editable',
    'fixed',
    'truncate',
    'header',
    'total',
    'footer',
    'contentType',
    'sorted',
    'sortable',
    function() {
      let classNames = ['Malartu-DataTable__Cell'];

      let {
        editable,
        fixed,
        truncate,
        header,
        total,
        footer,
        contentType,
        sorted,
        sortable,
      } = this.getProperties(
        'editable',
        'fixed',
        'truncate',
        'header',
        'total',
        'footer',
        'contentType',
        'sorted',
        'sortable'
      );

      if (editable) {
        classNames.push('Malartu-DataTable__Cell--editable');
      }

      if (fixed) {
        classNames.push('Malartu-DataTable__Cell--fixed');

        if (truncate) {
          classNames.push('Malartu-DataTable__Cell--truncated');
        }
      }

      if (header) {
        classNames.push('Malartu-DataTable__Cell--header');
      }

      if (total) {
        classNames.push('Malartu-DataTable__Cell--total');
      }

      if (footer) {
        classNames.push('Malartu-DataTable__Cell--footer');
      }

      if (contentType === 'numeric') {
        classNames.push('Malartu-DataTable__Cell--numeric');
      }

      if (sorted) {
        classNames.push('Malartu-DataTable__Cell--sorted');
      }

      if (sortable) {
        classNames.push('Malartu-DataTable__Cell--sortable');
      }

      return classNames.join(' ');
    }
  ).readOnly(),

  /**
   * @property headerClassNames
   * @type {String}
   * @private
   */
  headerClassNames: computed('header', 'contentType', function() {
    let { header, contentType } = this.getProperties('header', 'contentType');

    if (isNone(header)) {
      return;
    }

    let classNames = ['Malartu-DataTable__Heading'];

    if (contentType === 'text') {
      classNames.push('Malartu-DataTable__Heading--left');
    }

    return classNames.join(' ');
  }).readOnly(),

  /**
   * @property style
   * @type {String}
   * @private
   */
  style: computed('height', function() {
    let height = this.get('height');
    return height ? htmlSafe(`height: ${height}px`) : undefined;
  }).readOnly(),

  /**
   * @property direction
   * @type {String}
   * @private
   */
  direction: computed(
    'sorted',
    'sortDirection',
    'defaultSortDirection',
    function() {
      let { sorted, sortDirection, defaultSortDirection } = this.getProperties(
        'sorted',
        'sortDirection',
        'defaultSortDirection'
      );

      return sorted ? sortDirection : defaultSortDirection;
    }
  ).readOnly(),

  /**
   * @property source
   * @type {String}
   * @private
   */
  source: computed('direction', function() {
    return `caret-${this.get('direction') === 'ascending' ? 'up' : 'down'}`;
  }).readOnly(),

  /**
   * @property oppositeDirection
   * @type {String}
   * @private
   */
  oppositeDirection: computed('sortDirection', function() {
    return this.get('sortDirection') === 'ascending'
      ? 'descending'
      : 'ascending';
  }).readOnly(),

  /**
   * @property sortAccessibilityLabel
   * @type {String}
   * @private
   */
  sortAccessibilityLabel: computed(
    'sorted',
    'oppositeDirection',
    'direction',
    function() {
      let { sorted, oppositeDirection, direction } = this.getProperties(
        'sorted',
        'oppositeDirection',
        'direction'
      );

      return `sort by ${sorted ? oppositeDirection : direction}`;
    }
  ).readOnly(),

  /**
   * @property innerTextField
   * @type {Component}
   * @public
   */
  innerTextField: Ember.TextField.extend({
    typeBinding: 'parentView.type',
    valueBinding: 'parentView.text',
    didInsertElement: function() {
      return this.$().focus();
    },
    focusOut: function() {
      return this.set('parentView.editing', false);
    }
  }),

  /**
   * @property onRowContentDidChange
   * @type {Function}
   * @public
   */
  // onRowContentDidChange: Ember.observer(function() {
  //   return this.set('editing', false);
  // }).observes('row.content'),
});
