import { helper } from '@ember/component/helper';

export function dataHelper(params, hash) {
  var field = hash.field || "metric";
  var row = hash.row;
  var date = hash.date;
  var data = hash.data;
  var type = hash.type;
  if(data){
    var rowData = data.rows.filter(function(r) {
      return r.id == row.id;
    })[0];
    if(rowData){
      var values = rowData.values.filter(function(v) {
        return v.date == date;
      })[0];
      if(values){
        var value = values[field];

        if(type == "number") {
          return value;
        }else if(type == "dollar"){
          return "$" +String(value);
        }else if(type == "percent"){
          return String(value / 100) + "%";
        }
      }
    }
  }
}

export default helper(dataHelper);
