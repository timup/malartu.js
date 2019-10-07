import { helper } from '@ember/component/helper';

// Cell Helper
export function columnHelper(params, hash) {
  // var row = hash.row;
  var offset = hash.offset;
  var column = hash.column;
  var cell = hash.cells.filter(function(cell) {
    return cell.column_id == column.id;
  })[0];
  if(cell && hash.data){
    var data = hash.data.cells.filter(function(c) {
      return c.id == cell.id;
    })[0];
    if(data) {
      return data.values[offset].date;
    }
  }
}

export default helper(columnHelper);
