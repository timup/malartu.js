import Model, { attr } from '@ember-data/model';

export default class ScheduleAccountModel extends Model {
  @attr('string') name;
}
