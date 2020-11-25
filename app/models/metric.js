import Model, { attr } from '@ember-data/model';

export default class MetricModel extends Model {
  @attr name;

  get url() {
    return `/metrics/${this.id}`;
  }
}
