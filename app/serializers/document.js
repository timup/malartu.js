import DS from "ember-data";

export default DS.JSONSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    let status = payload.status;
    let name, size;

    if (payload.document) {
      name = payload.document.name;
      size = payload.document.size;
    }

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
        attributes: {
          dates: dates,
          rows: rows,
          status: status,
          name: name,
          size: size
        }
      };
      payload.dates = dates;
      payload.rows = rows;
      payload.name = name;
      payload.size = size;
    } else {
      payload.rows = [];
      payload.dates = [];
      payload.name = '';
      payload.size = '';
    }

    payload.id = id;

    return this._super(...arguments);
  }
});
