import DS from "ember-data";

export default DS.JSONSerializer.extend({
  normalizeResponse(store, primaryModelClass, payload, id) {
    let status = payload.status;
    let { extension, name, sid, size } = payload.document;

    // if (payload.document) {
    //   name = payload.document.name;
    //   size = payload.document.size;

    // }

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
      payload.extension = extension;
      payload.name = name;
      payload.sid = sid;
      payload.size = size;
    } else {
      payload.rows = [];
      payload.dates = [];
      payload.extension = "";
      payload.name = "";
      payload.sid = "";
      payload.size = "";
    }

    payload.id = id;

    return this._super(...arguments);
  }
});
