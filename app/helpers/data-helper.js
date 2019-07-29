import Helper from '@ember/component/helper';
import { inject as service } from '@ember/service';

export default Helper.extend({
  numberStyle: service(),
  compute: function(params, hash) {
    var field = hash.field || "value";
    var row = hash.row;
    var date = hash.date;
    var data = hash.data;
    var type = hash.type;
    var decimals = hash.decimalPlaces;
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
          var number = this.get("numberStyle").numberWithDecimals(value, decimals);
          if(type == "percent"){
            number = this.get("numberStyle").numberWithDecimals(value / 100, decimals);
          }
          return this.get("numberStyle").numberWithFormat(number, type);
        }
      }
    }
  }
});
