import ApplicationAdapter from './application';
import { get } from '@ember/object';

export default ApplicationAdapter.extend({
  // https://github.com/emberjs/data/blob/v3.13.1/packages/adapter/addon/rest.js#L503
  findAll: function(store, type, sinceToken, snapshotRecordArray) {
    var query, url;
    if (sinceToken) { query = { since: sinceToken }; }

    let prefix = get(snapshotRecordArray, 'adapterOptions.prefix') || '';
    url = `${this.host}${prefix}${this.pathForType(type.modelName, null, null, 'findAll')}`;

    return this.ajax(url, 'GET', { data: query });
  },
});
