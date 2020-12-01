import Model, { attr } from '@ember-data/model';

export default Model.extend({
  createdAt: attr('date'),
  dashboardId: attr('number'),
  name: attr('string'),
  public: attr('boolean'),
  reportedBy: attr('number'),
  sid: attr('string'),
  updatedAt: attr('date')
});