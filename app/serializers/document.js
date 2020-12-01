import JSONSerializer from '@ember-data/serializer/json';

export default JSONSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    let { extension, name, sid, size } = payload.document;

    if (payload.data.length) {
      let dates = payload.data
        .flatMap(row => {
          return row.data.map(d => {
            return d.date;
          });
        })
        .uniq();
      let rows = payload.data.map(row => {
        return [
          row.title,
          row.data.map(d => {
            return d.value;
          })
        ].flat();
      });

      let suggestedMetrics = payload.data.map(row => {
        return {title: row.title, mapped: row.mapped};
      });

      payload.dates = dates;
      payload.rows = rows;
      payload.extension = extension;
      payload.name = name;
      payload.sid = sid;
      payload.size = size;
      payload.suggested = suggestedMetrics;
    } else {
      payload.rows = [];
      payload.dates = [];
      payload.extension = "";
      payload.name = "";
      payload.sid = "";
      payload.size = "";
      payload.suggested = [];
    }

    payload.id = id;

    return this._super(...arguments);
  }
});
