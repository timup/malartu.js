import Component from '@ember/component';
import { tagName, layout as templateLayout } from '@ember-decorators/component';
import layout from '../../templates/components/malartu-date-picker/weekday';
import deprecateClassArgument from '../../utils/deprecate-class-argument';

@deprecateClassArgument
@tagName('')
@templateLayout(layout)
export default class MalartuDatePickerWeekday extends Component {
  /**
   * @type {String}
   * @default null
   * @public
   */
  label = null;

  /**
   * @type {String}
   * @default null
   * @public
   */
  title = null;

  /**
   * @type {Boolean}
   * @default false
   * @public
   */
  current = false;
}
