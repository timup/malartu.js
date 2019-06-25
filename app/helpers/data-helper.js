import { helper } from '@ember/component/helper';

export function dataHelper(params, hash) {
  var field = hash.field || "metric";
  var row = hash.row;
  var date = hash.date;
  var data = hash.data;
  if(data){
    var rowData = data.rows.filter(function(r) {
      return r.id == row.id;
    })[0];
    if(rowData){
      var values = rowData.values.filter(function(v) {
        return v.date == date;
      })[0];
      if(values){
        return values[field];
      }
    }
  }
}

export default helper(dataHelper);
