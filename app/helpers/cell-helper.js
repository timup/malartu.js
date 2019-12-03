import { helper } from '@ember/component/helper';

// Cell Helper
export function viewHelper(params, hash) {
  var row = hash.row;
  var column = hash.column;
  var cells = hash.cells;
  var offset = hash.offset || 0;
  var cell = cells.filter(function(cell) {
    return cell.row_id == row.id && cell.column_id == column.id;
  })[0];

  if(cell && hash.return == "name") {
    var name = cell.metric.name;
    if(cell.metric.budget) { name += " - budget"; }
    return name;
  }else if(cell && hash.return == "id") {
    return cell.metric.metric_id;
  }else if(cell && hash.return == "cellId") {
    return cell.id;
  }else if(cell && hash.return == "data") {
    if(hash.data) {
      var cellData = hash.data.cells.filter(function(c) {
        return c.id == cell.id;
      })[0];
      if(cellData && cellData.values[offset]) {
        return cellData.values[offset].value;
      }else {
        return 0.0;
      }
    }else{
      return "";
    }
  }else{
    return cell;
  }
}

export default helper(viewHelper);
