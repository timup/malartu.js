import Component from '@ember/component';
import { computed } from '@ember/object';
import layout from '../../templates/components/malartu-date-picker/day';
import {
  monthsArray,
  isSameDay,
  dateIsInRange,
  dateIsSelected,
  isDateBefore,
  isDateAfter,
} from '../../utils/dates';

export default Component.extend({
  tagName: '',

  layout,

  /**
   * @property focusedDate
   * @public
   * @type {Date}
   * @default null
   */
  focusedDate: null,

  /**
   * @property day
   * @public
   * @type {Date}
   * @default null
   */
  day: null,

  /**
   * @property selectedDates
   * @public
   * @type {Object}
   * @default null
   */
  selectedDates: null,

  /**
   * @property disableDatesBefore
   * @public
   * @type {Date}
   * @default null
   */
  disableDatesBefore: null,

  /**
   * @property disableDatesAfter
   * @public
   * @type {Date}
   * @default null
   */
  disableDatesAfter: null,

  /**
   * @property allowRange
   * @public
   * @type {Boolean}
   * @default false
   */
  allowRange: false,

  /**
   * @property onClick
   * @public
   * @type {Function}
   * @default noop
   */
  onClick(/* day */) {},

  /**
   * @property onHover
   * @public
   * @type {Function}
   * @default noop
   */
  onHover(/* day */) {},

  /**
   * @property onFocus
   * @public
   * @type {Function}
   * @default noop
   */
  onFocus(/* day */) {},

  dayButtonClasses: computed(
    'selected',
    'disabled',
    'isDateToday',
    'inHoveringRange',
    'inRange',
    function() {
      let classNames = ['Malartu-DatePicker__Day'];
      let {
        selected,
        disabled,
        isDateToday,
        inHoveringRange,
        inRange,
      } = this;

      if (selected) {
        classNames.push('Malartu-DatePicker__Day--selected');
      }

      if (disabled) {
        classNames.push('Malartu-DatePicker__Day--disabled');
      }

      if (isDateToday) {
        classNames.push('Malartu-DatePicker__Day--today');
      }

      if (inHoveringRange || inRange) {
        classNames.push('Malartu-DatePicker__Day--inRange');
      }

      return classNames.join(' ');
    }
  ).readOnly(),

  date: computed('day', function() {
    let day = this.day;
    return day.getDate();
  }).readOnly(),

  isDateToday: computed('day', function() {
    let day = this.day;
    return isSameDay(new Date(), day);
  }).readOnly(),

  focused: computed('focusedDate', 'day', function() {
    let { focusedDate, day } = this;

    return focusedDate != null && isSameDay(day, focusedDate);
  }).readOnly(),

  selected: computed('selectedDates', 'day', function() {
    let { selectedDates, day } = this;

    return selectedDates != null && dateIsSelected(day, selectedDates);
  }).readOnly(),

  inRange: computed('selectedDates', 'day', function() {
    let selectedDates = this.selectedDates;
    let day = this.day;
    return selectedDates != null && dateIsInRange(day, selectedDates);
  }).readOnly(),

  disabled: computed(
    'day',
    'disableDatesBefore',
    'disableDatesAfter',
    function() {
      let { day, disableDatesBefore, disableDatesAfter } = this;

      return (
        (disableDatesBefore && isDateBefore(day, disableDatesBefore)) ||
        (disableDatesAfter && isDateAfter(day, disableDatesAfter))
      );
    }
  ).readOnly(),

  ariaLabel: computed('day', 'isDateToday', 'date', function() {
    let isDateToday = this.isDateToday;
    let day = this.day;
    let month = monthsArray[day.getMonth()];
    let date = this.date;
    let year = day.getFullYear();

    return `${isDateToday ? 'Today ' : ''}${month} ${date} ${year}`;
  }).readOnly(),

  tabIndex: computed(
    'focused',
    'selected',
    'disabled',
    'date',
    'isDateToday',
    function() {
      let {
        focused,
        selected,
        disabled,
        date,
        isDateToday,
      } = this;

      return (focused || selected || isDateToday || date === 1) && !disabled
        ? 0
        : -1;
    }
  ).readOnly(),

  inHoveringRange: computed(
    'day',
    'selectedDates',
    'hoverDate',
    'allowRange',
    function() {
      let { day, allowRange } = this;

      if (!allowRange || day === null) {
        return false;
      }

      let { selectedDates = {}, hoverDate } = this;

      const { start, end } = selectedDates;

      return isSameDay(start, end) && day > start && day <= hoverDate;
    }
  ).readOnly(),

  dataTestDatePickerDate: computed('day', function() {
    return this.day.toISOString();
  }).readOnly(),
});
