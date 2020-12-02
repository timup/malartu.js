import Component from '@ember/component';
import { computed } from '@ember/object';
import { isNone } from '@ember/utils';
import { deriveRange } from '../helpers/malartu-date-picker/derive-range';
import layout from '../templates/components/malartu-date-picker';
import {
  monthsArray,
  isDateAfter,
  isDateBefore,
  getNextDisplayYear,
  getNextDisplayMonth,
  getPreviousDisplayYear,
  getPreviousDisplayMonth,
  weekdays,
  isSameDay,
} from '../utils/dates';

const weekStartsOn = weekdays.Sunday;

export default Component.extend({
  classNames: ['Malartu-DatePicker'],

  layout,

  /**
   * The selected date or range of dates
   *
   * @property selected
   * @public
   * @type {Date | Object}
   * @default null
   */
  selected: null,

  /**
   * The month to show
   *
   * @property month
   * @public
   * @type {Number}
   * @default null
   */
  month: null,

  /**
   * The year to show
   *
   * @property year
   * @public
   * @type {Number}
   * @default null
   */
  year: null,

  /**
   * Disable selecting dates before this date
   *
   * @property disableDatesBefore
   * @public
   * @type {Date}
   * @default null
   */
  disableDatesBefore: null,

  /**
   * Disable selecting dates after this
   *
   * @property disableDatesAfter
   * @public
   * @type {Date}
   * @default null
   */
  disableDatesAfter: null,

  /**
   * The selection can span multiple months
   *
   * @property multiMonth
   * @public
   * @type {Boolean}
   * @default false
   */
  multiMonth: false,

  /**
   * First day of week. Sunday by default
   *
   * @property weekStartsOn
   * @public
   * @type {String}
   * @default 'Sunday'
   */
  weekStartsOn,

  /**
   * Allow a range of dates to be selected
   *
   * @property allowRange
   * @public
   * @type {Boolean}
   */
  allowRange: computed('selected', function() {
    let selected = this.selected;

    // debugger

    return selected !== null && !(selected instanceof Date);
  }),

  /**
   * Callback when date is selected
   *
   * @property title
   * @public
   * @type {Function}
   * @default noop
   */
  onChange(/* dateRange */) {},

  /**
   * Callback when month is changed
   *
   * @property onMonthChange
   * @public
   * @type {Function}
   * @default noop
   */
  onMonthChange(/* month, year */) {},

  hoverDate: null,

  focusDate: null,

  'data-test-date-picker': true,

  showNextYear: computed('month', 'year', function() {
    let { month, year } = this;

    return getNextDisplayYear(month, year);
  }).readOnly(),

  showNextMonth: computed('month', function() {
    return getNextDisplayMonth(this.month);
  }).readOnly(),

  showNextToNextYear: computed('showNextMonth', 'showNextYear', function() {
    let { showNextMonth, showNextYear } = this;

    return getNextDisplayYear(showNextMonth, showNextYear);
  }).readOnly(),

  showNextToNextMonth: computed('showNextMonth', function() {
    return getNextDisplayMonth(this.showNextMonth);
  }).readOnly(),

  showPreviousYear: computed('month', 'year', function() {
    let { month, year } = this;

    return getPreviousDisplayYear(month, year);
  }).readOnly(),

  showPreviousMonth: computed('month', function() {
    return getPreviousDisplayMonth(this.month);
  }).readOnly(),

  previousMonthName: computed('showPreviousMonth', function() {
    return monthsArray[this.showPreviousMonth];
  }).readOnly(),

  nextMonth: computed(
    'multiMonth',
    'showNextToNextMonth',
    'showNextMonth',
    function() {
      let {
        multiMonth,
        showNextToNextMonth,
        showNextMonth,
      } = this;

      return multiMonth
        ? monthsArray[showNextToNextMonth]
        : monthsArray[showNextMonth];
    }
  ).readOnly(),

  nextYear: computed(
    'multiMonth',
    'showNextToNextYear',
    'showNextYear',
    function() {
      let { multiMonth, showNextToNextYear, showNextYear } = this;

      return multiMonth ? showNextToNextYear : showNextYear;
    }
  ).readOnly(),

  previousMonthLabel: computed(
    'previousMonthName',
    'showPreviousYear',
    function() {
      return `Show previous month, ${this.previousMonthName} ${this.showPreviousYear}`;
    }
  ).readOnly(),

  nextMonthLabel: computed('nextMonth', 'nextYear', function() {
    return `Show next month, ${this.nextMonth} ${this.nextYear}`;
  }).readOnly(),

  setFocusDateAndHandleMonthChange(date) {
    this.onMonthChange(date.getMonth(), date.getFullYear());

    this.setProperties({
      hoverDate: date,
      focusDate: date,
    });
  },

  handleFocus(date) {
    this.set('focusDate', date);
  },

  resetFocus() {
    this.set('focusDate', null);
  },

  isSameSelectedDate(previousSelection, currentSelection) {
    if (previousSelection == null || currentSelection == null) {
      return previousSelection == null && currentSelection == null;
    }

    if (previousSelection instanceof Date || currentSelection instanceof Date) {
      return (
        previousSelection instanceof Date &&
        currentSelection instanceof Date &&
        isSameDay(previousSelection, currentSelection)
      );
    }

    return (
      isSameDay(previousSelection.start, currentSelection.start) &&
      isSameDay(previousSelection.end, currentSelection.end)
    );
  },

  /**
   * Events
   */
  keyUp({ key }) {
    let {
      disableDatesBefore,
      disableDatesAfter,
      focusDate,
      selected,
    } = this;

    let range = deriveRange(selected);
    let focusedDate = focusDate || (range && range.start);

    if (isNone(focusedDate)) {
      return;
    }

    if (key === 'ArrowUp') {
      let previousWeek = new Date(focusedDate);

      previousWeek.setDate(focusedDate.getDate() - 7);

      if (
        !(disableDatesBefore && isDateBefore(previousWeek, disableDatesBefore))
      ) {
        this.setFocusDateAndHandleMonthChange(previousWeek);
      }
    }

    if (key === 'ArrowDown') {
      let nextWeek = new Date(focusedDate);

      nextWeek.setDate(focusedDate.getDate() + 7);

      if (disableDatesAfter && isDateAfter(nextWeek, disableDatesAfter)) {
        this.setFocusDateAndHandleMonthChange(nextWeek);
      }
    }

    if (key === 'ArrowRight') {
      let tomorrow = new Date(focusedDate);

      tomorrow.setDate(focusedDate.getDate() + 1);

      if (!(disableDatesAfter && isDateAfter(tomorrow, disableDatesAfter))) {
        this.setFocusDateAndHandleMonthChange(tomorrow);
      }
    }

    if (key === 'ArrowLeft') {
      let yesterday = new Date(focusedDate);

      yesterday.setDate(focusedDate.getDate() - 1);

      if (
        !(disableDatesBefore && isDateBefore(yesterday, disableDatesBefore))
      ) {
        this.setFocusDateAndHandleMonthChange(yesterday);
      }
    }
  },

  keyDown(e) {
    let { key } = e;

    if (
      key === 'ArrowUp' ||
      key === 'ArrowDown' ||
      key === 'ArrowLeft' ||
      key === 'ArrowRight'
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  },

  didReceiveAttrs() {
    this._super(...arguments);

    let previousSelected = this._previousSelected;
    let selected = this.selected;

    if (
      previousSelected &&
      !this.isSameSelectedDate(previousSelected, selected)
    ) {
      this.resetFocus();
    }
  },

  actions: {
    handleDateSelection(dateRange) {
      let { end: endDate } = dateRange;

      this.setProperties({
        hoverDate: endDate,
        focusDate: new Date(endDate),
      });

      this.onChange(dateRange);
    },

    handleMonthChangeClick(month, year) {
      this.onMonthChange(month, year);

      this.set('focusDate', null);
    },
  },
});
