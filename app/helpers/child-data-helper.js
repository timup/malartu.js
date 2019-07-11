import { helper } from '@ember/component/helper';

export function childDataHelper(params, hash) {
  var row = hash.row;
  var data = hash.data;
  var presence = hash.presence || false;
  if(data){
    var rowData = data.rows.filter(function(r) {
      return r.id == row.id;
    })[0];
    if(rowData){
      if(presence){
        return rowData.formula && rowData.formula.length > 0;
      }else{
        return rowData.formula;
      }
    }
  }
}

export default helper(childDataHelper);
