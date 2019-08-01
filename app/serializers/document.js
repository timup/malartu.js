import DS from "ember-data";

export default DS.JSONSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id, requestType) {
    let status = payload.status;

    if (payload.data.length) {
      let dates = payload.data
        .map(row => {
          return row.data.map(d => {
            return d.date;
          });
        })
        .flatten()
        .uniq();
      let rows = payload.data.map(row => {
        return [
          row.title,
          row.data.map(d => {
            return d.value;
          })
        ].flatten();
      });

      delete payload.data;

      payload.data = {
        id: id,
        attributes: { dates: dates, rows: rows, status: status }
      };
      payload.dates = dates;
      payload.rows = rows;
    } else {
      payload.rows = [];
      payload.dates = [];
    }

    payload.id = id;

    return this._super(...arguments);
  }
});
