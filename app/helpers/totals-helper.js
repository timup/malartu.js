import Helper from '@ember/component/helper';

export default Helper.extend({
  compute: function(params, hash) {
    if(hash.for == "row") {
      return this.rows(hash);
    }else if(hash.for == "subRow") {
      var values = hash.values.map(function(v) { return v[1]; });
      return values.reduce(function(total, value) {
        return total + value;
      });
    }else if(hash.for == "column") {
      return this.columns(hash);
    }
  },
  columns: function(hash) {
    return hash.data.rows.map(function(r) {
      if(hash.field == "nextTo"){
        if(r.values.mapBy(hash.field)[hash.index]){
          return r.values.mapBy(hash.field)[hash.index][0];
        }
        return 0.0;
      }else{
        return r.values.mapBy(hash.field)[hash.index];
      }
    }).reduce(function(total, value) {
      return (total || 0) + (value || 0);
    });
  },
  rows: function(hash) {
    var data = hash.data.rows.filter(function(r) {
      return r.id == hash.row.id;
    })[0];
    if(data) {
      var values = data.values.mapBy("value");
      return values.reduce(function(total, value) {
        return (total || 0) + (value || 0);
      });
    }else{
      return 0.0;
    }
  }
});
